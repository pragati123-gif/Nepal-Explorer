import { useState } from "react";
import Card from "../ui/Card";
import Button from "../ui/Button";
import { MapPinIcon } from "../ui/Icons";

export default function DestinationCard({
  destination,
  canManage,
  onEdit,
  onDelete,
}) {
  const [confirming, setConfirming] = useState(false);

  return (
    <Card>
      <div className="flex items-start justify-between gap-2">
        <p className="text-lg font-semibold text-slate-900">
          {destination.name}
        </p>
        <span className="rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-semibold text-brand-700">
          {destination.category}
        </span>
      </div>
      {destination.region && (
        <p className="mt-1 inline-flex items-center gap-1 text-sm text-slate-500">
          <MapPinIcon className="h-3.5 w-3.5 text-brand-600" />
          {destination.region}
        </p>
      )}
      {destination.description && (
        <p className="mt-2 text-sm text-slate-600">{destination.description}</p>
      )}
      <p className="mt-4 font-semibold text-brand-700">
        From ${destination.price}
      </p>

      {canManage && (
        <div className="mt-4 flex flex-wrap gap-2">
          {confirming ? (
            <>
              <Button variant="danger" onClick={() => onDelete(destination)}>
                Yes, delete
              </Button>
              <Button variant="outline" onClick={() => setConfirming(false)}>
                Cancel
              </Button>
            </>
          ) : (
            <>
              <Button variant="outline" onClick={() => onEdit(destination)}>
                Edit
              </Button>
              <Button variant="ghost" onClick={() => setConfirming(true)}>
                Delete
              </Button>
            </>
          )}
        </div>
      )}
    </Card>
  );
}
