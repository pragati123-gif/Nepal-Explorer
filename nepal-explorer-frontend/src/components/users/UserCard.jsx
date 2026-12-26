import { useState } from "react";
import Card from "../ui/Card";
import Avatar from "../ui/Avatar";
import Button from "../ui/Button";
import { ShieldIcon } from "../ui/Icons";

export default function UserCard({
  userItem,
  isSelf,
  onEdit,
  onDelete,
}) {
  const [confirming, setConfirming] = useState(false);

  return (
    <Card className="flex flex-col justify-between">
      <div className="flex items-start gap-3">
        <Avatar user={userItem} size="md" />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="truncate text-base font-semibold text-slate-900">
              {userItem.name}
            </h2>
            <span
              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                userItem.role === "admin"
                  ? "bg-brand-100 text-brand-700"
                  : "bg-slate-100 text-slate-700"
              }`}
            >
              {userItem.role === "admin" && <ShieldIcon className="h-3 w-3" />}
              {userItem.role}
            </span>
          </div>
          <p className="mt-0.5 truncate text-sm text-slate-600">
            {userItem.email}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Joined {new Date(userItem.created_at).toLocaleDateString()}
          </p>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2 border-t border-slate-100 pt-3">
        {confirming ? (
          <>
            <Button variant="danger" onClick={() => onDelete(userItem)}>
              Yes, delete
            </Button>
            <Button variant="outline" onClick={() => setConfirming(false)}>
              Cancel
            </Button>
          </>
        ) : (
          <>
            <Button variant="outline" onClick={() => onEdit(userItem)}>
              Edit
            </Button>
            {!isSelf && (
              <Button variant="ghost" onClick={() => setConfirming(true)}>
                Delete
              </Button>
            )}
          </>
        )}
      </div>
    </Card>
  );
}
