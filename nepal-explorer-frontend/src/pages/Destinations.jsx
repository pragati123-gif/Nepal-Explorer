import { useEffect, useState } from "react";
import Container from "../components/layout/Container";
import Alert from "../components/ui/Alert";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import DestinationCard from "../components/destinations/DestinationCard";
import DestinationForm from "../components/destinations/DestinationForm";
import { useDebounce } from "../hooks/useDebounce";
import {
  createDestination,
  deleteDestination,
  getDestinations,
  updateDestination,
} from "../api/destinations";
import { useAuth } from "../hooks/useAuth";
import { DESTINATION_CATEGORIES } from "../utils/validators";

const FILTER_CATEGORIES = ["All", ...DESTINATION_CATEGORIES];

export default function Destinations() {
  const { isAdmin } = useAuth();
  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [editing, setEditing] = useState(null);
  const debouncedSearch = useDebounce(search);

  useEffect(() => {
    let ignore = false;
    getDestinations({ search: debouncedSearch.trim(), category })
      .then((data) => {
        if (ignore) return;
        setDestinations(data);
        setError("");
      })
      .catch((err) => {
        if (!ignore) setError(err.message);
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });
    return () => {
      ignore = true;
    };
  }, [debouncedSearch, category]);

  function openForm(destination = {}) {
    setNotice("");
    setEditing(destination);
  }

  async function handleCreate(data) {
    const created = await createDestination(data);
    setDestinations([...destinations, created]);
    setEditing(null);
    setNotice("Destination added");
  }

  async function handleUpdate(data) {
    const updated = await updateDestination(editing.id, data);
    setDestinations(
      destinations.map((d) => (d.id === updated.id ? updated : d)),
    );
    setEditing(null);
    setNotice("Destination updated");
  }

  async function handleDelete(destination) {
    setNotice("");
    try {
      await deleteDestination(destination.id);
      setDestinations(destinations.filter((d) => d.id !== destination.id));
      setNotice("Destination deleted");
    } catch (err) {
      setError(err.message);
    }
  }

  const isEditingExisting = editing && editing.id;

  return (
    <Container className="py-8 sm:py-12">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            Destinations
          </h1>
          <p className="mt-1 text-slate-600">{destinations.length} shown</p>
        </div>

        {isAdmin && (
          <Button className="w-full sm:w-auto" onClick={() => openForm()}>
            Add destination
          </Button>
        )}
      </div>

      <div className="mt-6 flex flex-col gap-4">
        <Alert type="success">{notice}</Alert>
        <Alert>{error}</Alert>
        {isAdmin && editing && (
          <DestinationForm
            key={editing.id ?? "new"}
            initial={isEditingExisting ? editing : null}
            title={isEditingExisting ? "Edit destination" : "Add a destination"}
            submitLabel={
              isEditingExisting ? "Save changes" : "Add destination"
            }
            onSubmit={isEditingExisting ? handleUpdate : handleCreate}
            onCancel={() => setEditing(null)}
          />
        )}

        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="w-full sm:max-w-xs">
            <Input
              id="search"
              type="search"
              label="Search destinations"
              placeholder="Type a name or region"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {FILTER_CATEGORIES.map((item) => {
              const active = category === item;
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => setCategory(item)}
                  className={`min-h-10 rounded-lg px-3 text-sm font-medium transition-colors ${
                    active
                      ? "bg-brand-600 text-white"
                      : "border border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  {item}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="mt-6">
        {loading && <p className="text-slate-600">Loading destinations...</p>}
        {!loading && destinations.length === 0 && (
          <p className="text-slate-600">No destinations found.</p>
        )}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {destinations.map((destination) => (
            <DestinationCard
              key={destination.id}
              destination={destination}
              canManage={isAdmin}
              onEdit={openForm}
              onDelete={handleDelete}
            />
          ))}
        </div>
      </div>
    </Container>
  );
}
