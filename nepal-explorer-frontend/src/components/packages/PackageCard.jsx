import { useState } from "react";
import Card from "../ui/Card";
import Button from "../ui/Button";
import ItineraryUploader from "./ItineraryUploader";
import BookedList from "./BookedList";
import { itineraryUrl } from "../../api/packages";
import {
  CalendarIcon,
  CheckCircleIcon,
  FileTextIcon,
  MapPinIcon,
  UsersIcon,
} from "../ui/Icons";

export default function PackageCard({
  pkg,
  isAdmin,
  onToggleBook,
  onEdit,
  onDelete,
  onItineraryChange,
}) {
  const [busy, setBusy] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const [showBookings, setShowBookings] = useState(false);

  async function handleToggle() {
    setBusy(true);
    try {
      await onToggleBook(pkg);
    } finally {
      setBusy(false);
    }
  }

  const canOpenPdf = pkg.has_itinerary && (isAdmin || pkg.booked);

  return (
    <Card className="flex flex-col justify-between">
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-brand-100 px-3 py-1 text-xs font-semibold text-brand-700">
              {pkg.code}
            </span>
            {pkg.booked && (
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
                <CheckCircleIcon className="h-3.5 w-3.5" />
                Booked
              </span>
            )}
          </div>
          <span className="text-base font-bold text-brand-700">
            ${pkg.price}
          </span>
        </div>

        <h2 className="mt-3 text-lg font-semibold text-slate-900">
          {pkg.title}
        </h2>

        <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-slate-600">
          <span className="inline-flex items-center gap-1">
            <MapPinIcon className="h-4 w-4 text-brand-600" />
            {pkg.destination}
          </span>
          <span className="inline-flex items-center gap-1">
            <CalendarIcon className="h-4 w-4 text-brand-600" />
            {pkg.days} {pkg.days === 1 ? "day" : "days"}
          </span>
          <span className="inline-flex items-center gap-1">
            <UsersIcon className="h-4 w-4 text-brand-600" />
            {pkg.booked_count} booked
          </span>
        </div>
      </div>

      <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
        {!isAdmin && (
          <Button
            variant={pkg.booked ? "outline" : "primary"}
            onClick={handleToggle}
            disabled={busy}
          >
            {busy
              ? "Please wait..."
              : pkg.booked
                ? "Cancel booking"
                : "Book now"}
          </Button>
        )}
        {canOpenPdf && (
          <Button
            as="a"
            href={itineraryUrl(pkg.id)}
            target="_blank"
            rel="noopener noreferrer"
            variant="outline"
          >
            <FileTextIcon className="mr-1.5 h-4 w-4" />
            Open Itinerary PDF
          </Button>
        )}
      </div>

      {!isAdmin && pkg.has_itinerary && !pkg.booked && (
        <p className="mt-2 text-sm text-slate-500">
          Book this package to open its itinerary PDF.
        </p>
      )}

      {isAdmin && (
        <div className="mt-4 flex flex-col gap-4 border-t border-slate-200 pt-4">
          <ItineraryUploader pkg={pkg} onChange={onItineraryChange} />
          <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
            {confirming ? (
              <>
                <Button variant="danger" onClick={() => onDelete(pkg)}>
                  Yes, delete
                </Button>
                <Button variant="outline" onClick={() => setConfirming(false)}>
                  Cancel
                </Button>
              </>
            ) : (
              <>
                <Button variant="outline" onClick={() => onEdit(pkg)}>
                  Edit
                </Button>
                <Button
                  variant="ghost"
                  onClick={() => setShowBookings(!showBookings)}
                >
                  {showBookings ? "Hide bookings" : "Bookings"}
                </Button>
                <Button variant="ghost" onClick={() => setConfirming(true)}>
                  Delete
                </Button>
              </>
            )}
          </div>
          {showBookings && <BookedList packageId={pkg.id} />}
        </div>
      )}
    </Card>
  );
}
