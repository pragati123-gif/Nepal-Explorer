import { useEffect, useState } from "react";
import Avatar from "../ui/Avatar";
import Alert from "../ui/Alert";
import { getBookedUsers } from "../../api/packages";

export default function BookedList({ packageId }) {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getBookedUsers(packageId)
      .then((data) => setUsers(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [packageId]);

  return (
    <div className="rounded-lg bg-slate-50 p-3">
      {loading && <p className="text-sm text-slate-600">Loading bookings...</p>}
      <Alert>{error}</Alert>
      {!loading && !error && users.length === 0 && (
        <p className="text-sm text-slate-600">No travellers have booked yet.</p>
      )}
      <ul className="flex flex-col gap-3">
        {users.map((traveller) => (
          <li key={traveller.id} className="flex items-center gap-3">
            <Avatar user={traveller} size="sm" />
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-slate-900">
                {traveller.name}
              </p>
              <p className="truncate text-xs text-slate-600">
                {traveller.email}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
