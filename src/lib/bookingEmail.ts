import { BRAND_CONTACT, FLEET_VEHICLES, TRIP_TYPE_LABELS } from '../data/travelData';
import type { PortalBooking } from '../types/portal';

export interface EmailDeliveryResult {
  sent: boolean;
  configured: boolean;
  recipient?: string;
  error?: string;
}

export function formatBookingEmailText(b: PortalBooking): { subject: string; body: string } {
  const vehicle = FLEET_VEHICLES.find((v) => v.id === b.vehicleId)?.name ?? b.vehicleId;
  const tripLabel = TRIP_TYPE_LABELS[b.tripType] ?? b.tripType;
  const destination = b.packageTitle || b.destination;
  const subject = `Trip Request ${b.referenceId} - ${destination}`;
  const body = [
    'Hello Shanmugam Travels and Tourism,',
    '',
    `Booking ID: ${b.referenceId}`,
    `Trip Type: ${tripLabel}`,
    `Package / Destination: ${destination}`,
    b.tierName ? `Option: ${b.tierName}` : '',
    `Name: ${b.fullName}`,
    `Mobile: ${b.phone}`,
    b.email && b.email !== BRAND_CONTACT.email ? `Email: ${b.email}` : '',
    `Pickup: ${b.pickupCity}`,
    `Travel Date: ${b.travelDate}`,
    `People: ${b.passengers}`,
    `Vehicle: ${vehicle}`,
    b.specialNotes ? `Special Request: ${b.specialNotes}` : '',
    '',
    'Please confirm availability and share quote details.',
  ]
    .filter(Boolean)
    .join('\n');

  return { subject, body };
}

export function buildMailtoHref(b: PortalBooking): string {
  const { subject, body } = formatBookingEmailText(b);
  return `mailto:${BRAND_CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function buildGmailWebHref(b: PortalBooking): string {
  const { subject, body } = formatBookingEmailText(b);
  return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(BRAND_CONTACT.email)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function buildWhatsAppBookingHref(b: PortalBooking): string {
  const { body } = formatBookingEmailText(b);
  return `https://wa.me/${BRAND_CONTACT.whatsappNumber}?text=${encodeURIComponent(body)}`;
}

export async function sendBookingEmailToOwner(b: PortalBooking): Promise<EmailDeliveryResult> {
  const vehicleName = FLEET_VEHICLES.find((v) => v.id === b.vehicleId)?.name ?? b.vehicleId;
  const tripType = TRIP_TYPE_LABELS[b.tripType] ?? b.tripType;

  try {
    const res = await fetch('/api/send-booking', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        referenceId: b.referenceId,
        tripType,
        packageTitle: b.packageTitle || '',
        tierName: b.tierName || '',
        vehicleName,
        pickupCity: b.pickupCity,
        destination: b.destination,
        travelDate: b.travelDate,
        passengers: b.passengers,
        fullName: b.fullName,
        phone: b.phone,
        email: b.email === BRAND_CONTACT.email ? '' : b.email,
        specialNotes: b.specialNotes || '',
      }),
    });
    const data = (await res.json()) as EmailDeliveryResult;
    return data;
  } catch {
    return {
      sent: false,
      configured: false,
      error: 'Could not reach the email server right now. Please tap Open in Gmail below.',
    };
  }
}

export async function triggerOwnerTestEmail(): Promise<EmailDeliveryResult> {
  try {
    const res = await fetch('/api/test-email', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    });
    const data = (await res.json()) as EmailDeliveryResult;
    return data;
  } catch {
    return {
      sent: false,
      configured: false,
      error: 'Could not reach the email server right now.',
    };
  }
}
