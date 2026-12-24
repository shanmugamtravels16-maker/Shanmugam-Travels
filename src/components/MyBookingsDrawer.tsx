import React, { useMemo, useState } from 'react';
import { Mail, Search, Trash2, X } from 'lucide-react';
import { buildGmailWebHref, buildMailtoHref } from '../lib/bookingEmail';
import type { PortalBooking } from '../types/portal';

interface MyBookingsDrawerProps {
  open: boolean;
  onClose: () => void;
  bookings: PortalBooking[];
  onDelete: (refId: string) => void;
}

export const MyBookingsDrawer: React.FC<MyBookingsDrawerProps> = ({
  open,
  onClose,
  bookings,
  onDelete,
}) => {
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return bookings;
    return bookings.filter(
      (b) =>
        b.referenceId.toLowerCase().includes(q) ||
        b.phone.toLowerCase().includes(q) ||
        b.fullName.toLowerCase().includes(q) ||
        (b.packageTitle ?? b.destination).toLowerCase().includes(q)
    );
  }, [bookings, search]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#072233]/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-slate-200 bg-[#0B344D] px-5 py-4 text-white">
          <div>
            <h3 className="font-display text-lg font-bold">My Bookings</h3>
            <p className="text-xs text-[#C7D7E2]">
              {bookings.length} saved {bookings.length === 1 ? 'request' : 'requests'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close my bookings"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="border-b border-slate-200 p-4">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by phone or booking ID..."
              className="w-full rounded-lg border border-slate-300 py-2 pl-9 pr-3 text-sm text-slate-900 focus:border-[#0B344D] focus:outline-none"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4">
          {filtered.length === 0 ? (
            <div className="py-14 text-center">
              <p className="font-display text-lg font-semibold text-slate-900">
                No bookings found
              </p>
              <p className="mt-1 text-sm text-slate-500">
                Request any temple tour, adventure trip, or cab to see your slip here.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {filtered.map((b) => (
                <div
                  key={b.referenceId}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs font-semibold text-[#A8710B]">{b.referenceId}</p>
                      <p className="mt-0.5 text-sm font-bold text-slate-900">
                        {b.packageTitle ?? b.destination}
                      </p>
                      <p className="mt-1 text-xs text-slate-600">
                        {b.pickupCity} · {b.travelDate} · {b.passengers} People
                      </p>
                      <p className="text-xs text-slate-500">
                        {b.fullName} ({b.phone})
                      </p>
                    </div>
                    <span className="shrink-0 text-xs font-semibold text-[#0B344D]">
                      {b.tierName ??
                        (b.tripType === 'group'
                          ? 'Group Trip'
                          : b.tripType === 'adventure'
                            ? 'Adventure'
                            : 'Trip')}
                    </span>
                  </div>

                  <div className="mt-3 flex items-center justify-between border-t border-slate-200 pt-3">
                    <div className="flex items-center gap-4">
                      <a
                        href={buildGmailWebHref(b)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B344D] hover:underline"
                      >
                        <Mail className="h-3.5 w-3.5" />
                        <span>Open in Gmail</span>
                      </a>
                      <a
                        href={buildMailtoHref(b)}
                        className="text-xs font-medium text-slate-600 hover:text-[#0B344D] hover:underline"
                      >
                        Mail App
                      </a>
                    </div>
                    <button
                      type="button"
                      onClick={() => onDelete(b.referenceId)}
                      className="inline-flex items-center gap-1 text-xs font-medium text-red-600 hover:underline"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      <span>Remove</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
