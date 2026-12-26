import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Container from "../components/layout/Container";
import Card from "../components/ui/Card";
import Alert from "../components/ui/Alert";
import Input from "../components/ui/Input";
import { useAuth } from "../hooks/useAuth";
import { getDestinations } from "../api/destinations";
import {
  CompassIcon,
  MapPinIcon,
  PackageIcon,
  UsersIcon,
} from "../components/ui/Icons";

const CATEGORIES = [
  "All",
  "Adventure",
  "Cultural",
  "Nature",
  "Wildlife",
  "Honeymoon",
];

export default function Dashboard() {
  const { user } = useAuth();
  const [destinations, setDestinations] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    getDestinations({ search, category })
      .then((data) => {
        if (active) setDestinations(data);
      })
      .catch((err) => {
        if (active) setError(err.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [search, category]);

  function handleSearchChange(e) {
    setLoading(true);
    setError("");
    setSearch(e.target.value);
  }

  function handleCategoryChange(item) {
    setLoading(true);
    setError("");
    setCategory(item);
  }

  return (
    <Container className="py-8 sm:py-12">
      <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
        Welcome, {user.name}
      </h1>
      <p className="mt-1 text-slate-600">
        Role: {user.role}. Member since{" "}
        {new Date(user.created_at).toLocaleDateString()}.
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <Link to="/destinations" className="group">
          <Card className="flex items-center gap-3 transition-colors group-hover:border-brand-300">
            <span className="rounded-lg bg-brand-50 p-2.5 text-brand-700">
              <CompassIcon className="h-5 w-5" />
            </span>
            <div>
              <p className="font-semibold text-slate-900">Destinations</p>
              <p className="text-xs text-slate-600">Explore Nepal places</p>
            </div>
          </Card>
        </Link>
        <Link to="/packages" className="group">
          <Card className="flex items-center gap-3 transition-colors group-hover:border-brand-300">
            <span className="rounded-lg bg-brand-50 p-2.5 text-brand-700">
              <PackageIcon className="h-5 w-5" />
            </span>
            <div>
              <p className="font-semibold text-slate-900">Travel Packages</p>
              <p className="text-xs text-slate-600">Book &amp; view itineraries</p>
            </div>
          </Card>
        </Link>
        <Link to={user.role === "admin" ? "/admin/users" : "/profile"} className="group">
          <Card className="flex items-center gap-3 transition-colors group-hover:border-brand-300">
            <span className="rounded-lg bg-brand-50 p-2.5 text-brand-700">
              <UsersIcon className="h-5 w-5" />
            </span>
            <div>
              <p className="font-semibold text-slate-900">
                {user.role === "admin" ? "User Management" : "My Profile"}
              </p>
              <p className="text-xs text-slate-600">
                {user.role === "admin" ? "Manage portal accounts" : "Update details & photo"}
              </p>
            </div>
          </Card>
        </Link>
      </div>

      <h2 className="mt-10 text-xl font-semibold text-slate-900">
        Destinations
      </h2>
      <p className="mt-1 text-sm text-slate-600">
        This list comes from a protected API route.
      </p>

      <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="w-full sm:max-w-xs">
          <Input
            id="destination-search"
            label="Search destinations"
            placeholder="Pokhara, Mustang, heritage..."
            value={search}
            onChange={handleSearchChange}
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((item) => {
            const active = category === item;
            return (
              <button
                key={item}
                type="button"
                onClick={() => handleCategoryChange(item)}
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

      <div className="mt-6">
        {loading && <p className="text-slate-600">Loading destinations...</p>}
        <Alert>{error}</Alert>
        {!loading && !error && destinations.length === 0 && (
          <p className="text-slate-600">No destinations match your filter.</p>
        )}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {destinations.map((destination) => (
            <Card key={destination.id}>
              <div className="flex items-start justify-between gap-2">
                <p className="text-lg font-semibold text-slate-900">
                  {destination.name}
                </p>
                <span className="rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-semibold text-brand-700">
                  {destination.category}
                </span>
              </div>
              <p className="mt-1 inline-flex items-center gap-1 text-sm text-slate-500">
                <MapPinIcon className="h-3.5 w-3.5 text-brand-600" />
                {destination.region}
              </p>
              <p className="mt-2 text-sm text-slate-600">
                {destination.description}
              </p>
              <p className="mt-4 font-semibold text-brand-700">
                From ${destination.price}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </Container>
  );
}
