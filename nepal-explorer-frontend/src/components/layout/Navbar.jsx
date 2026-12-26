import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Container from "./Container";
import Button from "../ui/Button";
import Avatar from "../ui/Avatar";
import { MountainIcon } from "../ui/Icons";
import { useAuth } from "../../hooks/useAuth";

const links = [
  { label: "Home", href: "/#top" },
  { label: "Features", href: "/#features" },
  { label: "Destinations", href: "/#destinations" },
  { label: "Packages", href: "/#packages" },
  { label: "How it works", href: "/#how" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function closeMenu() {
    setOpen(false);
  }

  async function handleLogout() {
    await logout();
    closeMenu();
    navigate("/");
  }

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 backdrop-blur">
      <Container className="flex h-16 items-center justify-between">
        <Link
          to="/"
          className="flex items-center gap-2 text-xl font-bold text-brand-700"
        >
          <MountainIcon className="h-6 w-6" />
          <span>Nepal Explorer</span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-slate-600 hover:text-brand-700"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          {user ? (
            <>
              <Link
                to="/profile"
                className="flex items-center gap-2 rounded-lg px-2 py-1 hover:bg-slate-100"
              >
                <Avatar user={user} size="sm" />
                <span className="text-sm font-medium text-slate-700">
                  {user.name}
                </span>
              </Link>
              <Button as={Link} to="/dashboard" variant="ghost">
                Dashboard
              </Button>
              <Button as={Link} to="/destinations" variant="ghost">
                Destinations
              </Button>
              <Button as={Link} to="/packages" variant="ghost">
                Packages
              </Button>
              {user.role === "admin" && (
                <Button as={Link} to="/admin/users" variant="ghost">
                  Users
                </Button>
              )}
              <Button variant="outline" onClick={handleLogout}>
                Log out
              </Button>
            </>
          ) : (
            <>
              <Button as={Link} to="/login" variant="ghost">
                Log in
              </Button>
              <Button as={Link} to="/register">
                Get started
              </Button>
            </>
          )}
        </div>

        <button
          type="button"
          className="min-h-11 rounded-lg px-4 font-semibold text-slate-700 hover:bg-slate-100 md:hidden"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
        >
          {open ? "Close" : "Menu"}
        </button>
      </Container>

      {open && (
        <div className="border-t border-slate-200 bg-white md:hidden">
          <Container className="flex flex-col gap-1 py-3">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className="rounded-lg px-3 py-3 text-base text-slate-700 hover:bg-slate-100"
              >
                {link.label}
              </a>
            ))}

            <div className="mt-2 flex flex-col gap-2">
              {user ? (
                <>
                  <Link
                    to="/profile"
                    onClick={closeMenu}
                    className="flex items-center gap-3 rounded-lg px-3 py-2 hover:bg-slate-100"
                  >
                    <Avatar user={user} size="sm" />
                    <span className="text-sm font-medium text-slate-700">
                      {user.name}
                    </span>
                  </Link>
                  <Button
                    as={Link}
                    to="/dashboard"
                    variant="outline"
                    onClick={closeMenu}
                  >
                    Dashboard
                  </Button>
                  <Button
                    as={Link}
                    to="/destinations"
                    variant="outline"
                    onClick={closeMenu}
                  >
                    Destinations
                  </Button>
                  <Button
                    as={Link}
                    to="/packages"
                    variant="outline"
                    onClick={closeMenu}
                  >
                    Packages
                  </Button>
                  {user.role === "admin" && (
                    <Button
                      as={Link}
                      to="/admin/users"
                      variant="outline"
                      onClick={closeMenu}
                    >
                      Users
                    </Button>
                  )}
                  <Button onClick={handleLogout}>Log out</Button>
                </>
              ) : (
                <>
                  <Button
                    as={Link}
                    to="/login"
                    variant="outline"
                    onClick={closeMenu}
                  >
                    Log in
                  </Button>
                  <Button as={Link} to="/register" onClick={closeMenu}>
                    Get started
                  </Button>
                </>
              )}
            </div>
          </Container>
        </div>
      )}
    </header>
  );
}
