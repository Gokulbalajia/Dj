import {
  BUSINESS_INFO,
  type FoodPreferenceOption,
  type LocationId,
  type RoomTypeOption,
} from '../data/pgData';

export interface EnquiryPayload {
  fullName: string;
  mobileNumber: string;
  preferredLocation: LocationId;
  roomType: RoomTypeOption;
  foodPreference: FoodPreferenceOption;
  expectedJoiningDate: string;
  additionalMessage: string;
}

export function buildWhatsAppEnquiryUrl(payload: EnquiryPayload): string {
  const lines = [
    `Hello ${BUSINESS_INFO.ownerName} (${BUSINESS_INFO.brandName}),`,
    `I would like to enquire about room availability.`,
    ``,
    `*Full Name:* ${payload.fullName.trim()}`,
    `*Mobile Number:* ${payload.mobileNumber.trim()}`,
    `*Preferred Location:* ${payload.preferredLocation}`,
    `*Room Type:* ${payload.roomType}`,
    `*Food Preference:* ${payload.foodPreference}`,
    `*Expected Joining Date:* ${payload.expectedJoiningDate}`,
    `*Additional Message:* ${payload.additionalMessage.trim() || 'None'}`,
    ``,
    `Please let me know room availability and check-in details.`,
  ];

  const encodedText = encodeURIComponent(lines.join('\n'));
  return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodedText}`;
}

export function buildDirectWhatsAppUrl(customMessage?: string): string {
  const defaultMsg =
    customMessage ??
    `Hello ${BUSINESS_INFO.ownerName}, I would like to enquire about PG room availability at ${BUSINESS_INFO.brandName}, Chennai.`;
  return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(defaultMsg)}`;
}
