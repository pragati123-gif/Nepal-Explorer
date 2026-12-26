import { useEffect, useState } from "react";
import Container from "../components/layout/Container";
import Alert from "../components/ui/Alert";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import PackageCard from "../components/packages/PackageCard";
import PackageForm from "../components/packages/PackageForm";
import { useAuth } from "../hooks/useAuth";
import {
  bookPackage,
  cancelPackageBooking,
  createPackage,
  deletePackage,
  getPackages,
  updatePackage,
} from "../api/packages";

export default function Packages() {
  const { isAdmin } = useAuth();
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [search, setSearch] = useState("");
  const [tab, setTab] = useState("all");
  const [editing, setEditing] = useState(null);

  useEffect(() => {
    getPackages()
      .then((data) => setPackages(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  function replacePackage(updated) {
    setPackages(
      packages.map((p) => (p.id === updated.id ? { ...p, ...updated } : p)),
    );
  }

  function openForm(pkg = {}) {
    setNotice("");
    setEditing(pkg);
  }

  async function handleCreate(data) {
    const created = await createPackage(data);
    setPackages([
      ...packages,
      { ...created, booked: false, booked_count: 0 },
    ]);
    setEditing(null);
    setNotice("Package added");
  }

  async function handleUpdate(data) {
    const updated = await updatePackage(editing.id, data);
    replacePackage(updated);
    setEditing(null);
    setNotice("Package updated");
  }

  async function handleDelete(pkg) {
    setNotice("");
    setError("");
    try {
      await deletePackage(pkg.id);
      setPackages(packages.filter((p) => p.id !== pkg.id));
      setNotice(`${pkg.title} deleted`);
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleToggleBook(pkg) {
    setNotice("");
    setError("");
    try {
      if (pkg.booked) {
        await cancelPackageBooking(pkg.id);
        replacePackage({
          id: pkg.id,
          booked: false,
          booked_count: pkg.booked_count - 1,
        });
        setNotice(`Booking cancelled for ${pkg.title}`);
      } else {
        await bookPackage(pkg.id);
        replacePackage({
          id: pkg.id,
          booked: true,
          booked_count: pkg.booked_count + 1,
        });
        setNotice(`Booked ${pkg.title}`);
      }
    } catch (err) {
      setError(err.message);
    }
  }

  const myCount = packages.filter((p) => p.booked).length;
  const visible = packages.filter((p) => {
    const text = `${p.code} ${p.title} ${p.destination}`.toLowerCase();
    const matches = text.includes(search.trim().toLowerCase());
    return matches && (tab === "all" || p.booked);
  });
  const isEditingExisting = editing && editing.id;

  return (
    <Container className="py-8 sm:py-12">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            Travel Packages
          </h1>
          <p className="mt-1 text-slate-600">{visible.length} shown</p>
        </div>
        {isAdmin && (
          <Button className="w-full sm:w-auto" onClick={() => openForm()}>
            Add package
          </Button>
        )}
      </div>

      <div className="mt-6 flex flex-col gap-4">
        <Alert type="success">{notice}</Alert>
        <Alert>{error}</Alert>
        {isAdmin && editing && (
          <PackageForm
            key={editing.id ?? "new"}
            initial={isEditingExisting ? editing : null}
            title={isEditingExisting ? "Edit package" : "Add a package"}
            submitLabel={isEditingExisting ? "Save changes" : "Add package"}
            onSubmit={isEditingExisting ? handleUpdate : handleCreate}
            onCancel={() => setEditing(null)}
          />
        )}

        {!isAdmin && (
          <div className="flex flex-wrap gap-2">
            <Button
              variant={tab === "all" ? "primary" : "outline"}
              aria-pressed={tab === "all"}
              onClick={() => setTab("all")}
            >
              All packages
            </Button>
            <Button
              variant={tab === "mine" ? "primary" : "outline"}
              aria-pressed={tab === "mine"}
              onClick={() => setTab("mine")}
            >
              My bookings ({myCount})
            </Button>
          </div>
        )}

        <Input
          id="package-search"
          type="search"
          label="Search by code, title, or destination"
          placeholder="Type to search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="mt-6">
        {loading && <p className="text-slate-600">Loading packages...</p>}
        {!loading && visible.length === 0 && (
          <p className="text-slate-600">
            {tab === "mine"
              ? "You have not booked any travel package yet."
              : "No packages found."}
          </p>
        )}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((pkg) => (
            <PackageCard
              key={pkg.id}
              pkg={pkg}
              isAdmin={isAdmin}
              onToggleBook={handleToggleBook}
              onEdit={openForm}
              onDelete={handleDelete}
              onItineraryChange={replacePackage}
            />
          ))}
        </div>
      </div>
    </Container>
  );
}
