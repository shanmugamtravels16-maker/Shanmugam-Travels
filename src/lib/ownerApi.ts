import type { BookingStatus } from '../types/portal';

export interface OwnerBookingRecord {
  referenceId: string;
  createdAt: string;
  status: BookingStatus;
  tripType: string;
  packageTitle: string;
  tierName: string;
  vehicleName: string;
  pickupCity: string;
  destination: string;
  travelDate: string;
  passengers: number;
  fullName: string;
  phone: string;
  email: string;
  specialNotes: string;
}

export interface OwnerStatusResponse {
  envConfigured: boolean;
  passwordClaimed: boolean;
  authenticated: boolean;
  mailConfigured: boolean;
  ownerEmail: string;
}

export interface OwnerAuthResponse {
  ok: boolean;
  token?: string;
  error?: string;
}

export interface OwnerBookingsResponse {
  bookings: OwnerBookingRecord[];
  mailConfigured: boolean;
  ownerEmail: string;
}

function authHeaders(token: string | null): HeadersInit {
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  return headers;
}

export async function fetchOwnerStatus(token: string | null): Promise<OwnerStatusResponse | null> {
  try {
    const res = await fetch('/api/owner/status', {
      headers: authHeaders(token),
    });
    if (!res.ok) return null;
    return (await res.json()) as OwnerStatusResponse;
  } catch {
    return null;
  }
}

export async function setupOwnerPassword(password: string): Promise<OwnerAuthResponse> {
  try {
    const res = await fetch('/api/owner/setup', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password }),
    });
    const data = (await res.json()) as OwnerAuthResponse;
    if (!res.ok) {
      return { ok: false, error: data.error || 'Could not save owner password.' };
    }
    return data;
  } catch {
    return { ok: false, error: 'Could not reach the server. Please try again.' };
  }
}

export async function loginOwner(password: string): Promise<OwnerAuthResponse> {
  try {
    const res = await fetch('/api/owner/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password }),
    });
    const data = (await res.json()) as OwnerAuthResponse;
    if (!res.ok) {
      return { ok: false, error: data.error || 'Incorrect password.' };
    }
    return data;
  } catch {
    return { ok: false, error: 'Could not reach the server. Please try again.' };
  }
}

export async function logoutOwner(token: string | null): Promise<void> {
  if (!token) return;
  try {
    await fetch('/api/owner/logout', {
      method: 'POST',
      headers: authHeaders(token),
    });
  } catch {
    // Ignore network errors during logout
  }
}

export async function fetchOwnerBookings(
  token: string
): Promise<{ ok: boolean; status: number; data?: OwnerBookingsResponse; error?: string }> {
  try {
    const res = await fetch('/api/owner/bookings', {
      headers: authHeaders(token),
    });
    if (res.status === 401) {
      return { ok: false, status: 401, error: 'Session expired. Please sign in again.' };
    }
    if (!res.ok) {
      return { ok: false, status: res.status, error: 'Could not load bookings.' };
    }
    const data = (await res.json()) as OwnerBookingsResponse;
    return { ok: true, status: 200, data };
  } catch {
    return { ok: false, status: 0, error: 'Could not reach the server.' };
  }
}

export async function updateOwnerBookingStatus(
  token: string,
  referenceId: string,
  status: BookingStatus
): Promise<boolean> {
  try {
    const res = await fetch(`/api/owner/bookings/${encodeURIComponent(referenceId)}`, {
      method: 'PATCH',
      headers: authHeaders(token),
      body: JSON.stringify({ status }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function deleteOwnerBooking(token: string, referenceId: string): Promise<boolean> {
  try {
    const res = await fetch(`/api/owner/bookings/${encodeURIComponent(referenceId)}`, {
      method: 'DELETE',
      headers: authHeaders(token),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function sendOwnerTestEmail(
  token: string
): Promise<{ sent: boolean; configured: boolean; error?: string }> {
  try {
    const res = await fetch('/api/test-email', {
      method: 'POST',
      headers: authHeaders(token),
    });
    return (await res.json()) as { sent: boolean; configured: boolean; error?: string };
  } catch {
    return { sent: false, configured: false, error: 'Could not reach the server.' };
  }
}
