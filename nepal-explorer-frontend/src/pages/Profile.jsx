import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Container from "../components/layout/Container";
import Card from "../components/ui/Card";
import Input from "../components/ui/Input";
import PasswordInput from "../components/ui/PasswordInput";
import Button from "../components/ui/Button";
import Alert from "../components/ui/Alert";
import AvatarUploader from "../components/profile/AvatarUploader";
import { useAuth } from "../hooks/useAuth";
import { deleteProfile, updateProfile } from "../api/profile";
import { validateProfileUpdate } from "../utils/validators";

export default function Profile() {
  const { user, updateUser } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: user?.name ?? "",
    email: user?.email ?? "",
    password: "",
  });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [notice, setNotice] = useState("");
  const [saving, setSaving] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSave(e) {
    e.preventDefault();
    setServerError("");
    setNotice("");
    const nextErrors = validateProfileUpdate(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSaving(true);
    try {
      const data = await updateProfile({
        name: form.name.trim(),
        email: form.email.trim(),
        password: form.password || undefined,
      });
      updateUser(data.user);
      setForm((prev) => ({ ...prev, password: "" }));
      setNotice("Profile details updated");
    } catch (err) {
      setServerError(err.message);
    } finally {
      setSaving(false);
    }
  }

  async function handleDeleteAccount() {
    setDeleting(true);
    setServerError("");
    try {
      await deleteProfile();
      updateUser(null);
      navigate("/");
    } catch (err) {
      setServerError(err.message);
      setConfirmDelete(false);
    } finally {
      setDeleting(false);
    }
  }

  return (
    <Container className="py-8 sm:py-12">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            Your profile
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Role: <span className="font-medium capitalize">{user.role}</span>{" "}
            &middot; Member since{" "}
            {new Date(user.created_at).toLocaleDateString()}
          </p>
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Card>
          <h2 className="text-lg font-semibold text-slate-900">
            Profile picture{" "}
            <span className="ml-1 rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600">
              {user.role === "admin" ? "Optional" : "Mandatory"}
            </span>
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            JPG, PNG or WebP, up to 2 MB.
          </p>
          <div className="mt-4">
            <AvatarUploader />
          </div>
        </Card>

        <Card>
          <h2 className="text-lg font-semibold text-slate-900">
            Account details
          </h2>
          <form
            onSubmit={handleSave}
            noValidate
            className="mt-4 flex flex-col gap-4"
          >
            <Alert type="success">{notice}</Alert>
            <Alert>{serverError}</Alert>
            <Input
              id="profile-name"
              name="name"
              label="Full name"
              value={form.name}
              onChange={handleChange}
              error={errors.name}
            />
            <Input
              id="profile-email"
              name="email"
              type="email"
              label="Email"
              value={form.email}
              onChange={handleChange}
              error={errors.email}
            />
            <PasswordInput
              id="profile-password"
              name="password"
              label="New password (optional)"
              placeholder="Leave blank to keep current password"
              autoComplete="new-password"
              value={form.password}
              onChange={handleChange}
              error={errors.password}
            />
            <Button type="submit" disabled={saving}>
              {saving ? "Saving..." : "Save changes"}
            </Button>
          </form>

          <div className="mt-6 border-t border-slate-200 pt-4">
            <h3 className="text-sm font-semibold text-slate-900">
              Delete account
            </h3>
            <p className="mt-1 text-xs text-slate-600">
              Permanently remove your account and bookings.
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {confirmDelete ? (
                <>
                  <Button
                    variant="danger"
                    onClick={handleDeleteAccount}
                    disabled={deleting}
                  >
                    {deleting ? "Deleting..." : "Confirm delete"}
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => setConfirmDelete(false)}
                    disabled={deleting}
                  >
                    Cancel
                  </Button>
                </>
              ) : (
                <Button
                  variant="outline"
                  onClick={() => setConfirmDelete(true)}
                >
                  Delete my account
                </Button>
              )}
            </div>
          </div>
        </Card>
      </div>
    </Container>
  );
}
