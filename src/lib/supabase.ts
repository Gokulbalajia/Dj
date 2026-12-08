import type { GalleryCategory, LocationId } from '../data/pgData';
import type { EnquiryPayload } from '../utils/whatsapp';

/**
 * Supabase-ready integration layer for DJ MEN'S PG.
 *
 * Works cleanly on the frontend without requiring credentials.
 * When VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY are configured in `.env`,
 * enquiries, gallery images, and room availability can be persisted and fetched
 * directly via Supabase REST endpoints or @supabase/supabase-js.
 */

export interface SupabaseGalleryRecord {
  id: string;
  title: string;
  caption: string;
  category: GalleryCategory;
  image_url: string;
  display_order: number;
}

export interface SupabaseRoomAvailabilityRecord {
  id: string;
  location: LocationId;
  room_type: string;
  beds_available: number;
  updated_at: string;
}

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export function isSupabaseConfigured(): boolean {
  return Boolean(supabaseUrl && supabaseAnonKey);
}

/**
 * Saves a room enquiry to Supabase `room_enquiries` table when configured.
 * Gracefully no-ops if credentials are not yet set so WhatsApp enquiry always succeeds.
 */
export async function saveEnquiryToSupabase(
  payload: EnquiryPayload
): Promise<{ saved: boolean; error?: string }> {
  if (!isSupabaseConfigured()) {
    return { saved: false };
  }

  try {
    const response = await fetch(`${supabaseUrl}/rest/v1/room_enquiries`, {
      method: 'POST',
      headers: {
        apikey: supabaseAnonKey!,
        Authorization: `Bearer ${supabaseAnonKey!}`,
        'Content-Type': 'application/json',
        Prefer: 'return=minimal',
      },
      body: JSON.stringify({
        full_name: payload.fullName.trim(),
        mobile_number: payload.mobileNumber.trim(),
        preferred_location: payload.preferredLocation,
        room_type: payload.roomType,
        food_preference: payload.foodPreference,
        expected_joining_date: payload.expectedJoiningDate,
        additional_message: payload.additionalMessage.trim() || null,
        status: 'pending_owner_confirmation',
      }),
    });

    if (!response.ok) {
      return { saved: false, error: `HTTP ${response.status}` };
    }

    return { saved: true };
  } catch (err) {
    return {
      saved: false,
      error: err instanceof Error ? err.message : 'Unknown Supabase error',
    };
  }
}

/**
 * Fetches gallery images from Supabase `gallery_images` table if configured.
 * Returns null when unconfigured so the UI falls back cleanly to local `GALLERY_IMAGES`.
 */
export async function fetchGalleryFromSupabase(): Promise<SupabaseGalleryRecord[] | null> {
  if (!isSupabaseConfigured()) {
    return null;
  }

  try {
    const response = await fetch(
      `${supabaseUrl}/rest/v1/gallery_images?select=*&order=display_order.asc`,
      {
        headers: {
          apikey: supabaseAnonKey!,
          Authorization: `Bearer ${supabaseAnonKey!}`,
        },
      }
    );

    if (!response.ok) {
      return null;
    }

    return (await response.json()) as SupabaseGalleryRecord[];
  } catch {
    return null;
  }
}
