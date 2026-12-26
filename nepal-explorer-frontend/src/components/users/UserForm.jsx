import { useEffect, useState } from "react";
import Card from "../components/ui/Card";
import Input from "../components/ui/Input";
import PasswordInput from "../components/ui/PasswordInput";
import Button from "../components/ui/Button";
import Alert from "../components/ui/Alert";
import Avatar from "../components/ui/Avatar";
import { validateAdminUser } from "../../utils/validators";

const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_SIZE = 2 * 1024 * 1024;

export default function UserForm({
  initial,
  title,
  submitLabel,
  onSubmit,
  onCancel,
}) {
  const isEditing = Boolean(initial?.id);
  const [form, setForm] = useState({
    name: initial?.name ?? "",
    email: initial?.email ?? "",
    role: initial?.role ?? "user",
    password: "",
  });
  const [avatar, setAvatar] = useState(null);
  const [preview, setPreview] = useState("");
  const [removeExistingAvatar, setRemoveExistingAvatar] = useState(false);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  function handleChange(e) {
    const next = { ...form, [e.target.name]: e.target.value };
    if (e.target.name === "role" && e.target.value === "user") {
      setRemoveExistingAvatar(false);
    }
    setForm(next);
  }

  function handleFileChange(e) {
    const chosen = e.target.files[0];
    setErrors((prev) => ({ ...prev, avatar: "" }));
    if (!chosen) {
      setAvatar(null);
      setPreview("");
      return;
    }
    if (!ALLOWED_TYPES.includes(chosen.type)) {
      setAvatar(null);
      setPreview("");
      setErrors((prev) => ({
        ...prev,
        avatar: "Choose a JPG, PNG or WebP image",
      }));
      return;
    }
    if (chosen.size > MAX_SIZE) {
      setAvatar(null);
      setPreview("");
      setErrors((prev) => ({
        ...prev,
        avatar: "The image must be smaller than 2 MB",
      }));
      return;
    }
    setAvatar(chosen);
    setRemoveExistingAvatar(false);
    setPreview(URL.createObjectURL(chosen));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setServerError("");
    const nextErrors = validateAdminUser(form, {
      requirePassword: !isEditing,
    });
    const hasFinalAvatar =
      Boolean(avatar) || (Boolean(initial?.avatar_path) && !removeExistingAvatar);
    if (form.role === "user" && !hasFinalAvatar) {
      nextErrors.avatar = "Profile picture is mandatory for regular users";
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    try {
      const payload = new FormData();
      payload.append("name", form.name.trim());
      payload.append("email", form.email.trim());
      payload.append("role", form.role);
      if (form.password) {
        payload.append("password", form.password);
      }
      if (avatar) {
        payload.append("avatar", avatar);
      }
      if (removeExistingAvatar) {
        payload.append("removeAvatar", "true");
      }
      await onSubmit(payload);
    } catch (err) {
      setServerError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  const avatarRequired =
    form.role === "user" && (!initial?.avatar_path || removeExistingAvatar);

  return (
    <Card className="mb-6">
      <h2 className="text-lg font-semibold text-slate-900">{title}</h2>
      <form
        onSubmit={handleSubmit}
        noValidate
        className="mt-4 flex flex-col gap-4"
      >
        <Alert>{serverError}</Alert>
        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            id="user-name"
            name="name"
            label="Full name"
            placeholder="Sita Sharma"
            value={form.name}
            onChange={handleChange}
            error={errors.name}
          />
          <Input
            id="user-email"
            name="email"
            type="email"
            label="Email"
            placeholder="sita@example.com"
            value={form.email}
            onChange={handleChange}
            error={errors.email}
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="user-role"
              className="text-sm font-medium text-slate-700"
            >
              Role
            </label>
            <select
              id="user-role"
              name="role"
              value={form.role}
              onChange={handleChange}
              className="min-h-11 rounded-lg border border-slate-300 bg-white px-3 text-slate-900 focus:border-brand-600 focus:outline-none"
            >
              <option value="user">User (avatar mandatory)</option>
              <option value="admin">Admin (avatar optional)</option>
            </select>
            {errors.role && (
              <p className="text-sm text-red-600">{errors.role}</p>
            )}
          </div>

          <PasswordInput
            id="user-password"
            name="password"
            label={isEditing ? "New password (optional)" : "Password"}
            placeholder={
              isEditing ? "Leave blank to keep current" : "At least 8 characters"
            }
            autoComplete="new-password"
            value={form.password}
            onChange={handleChange}
            error={errors.password}
          />
        </div>

        <div className="flex flex-col gap-2">
          <label
            htmlFor="user-avatar"
            className="text-sm font-medium text-slate-700"
          >
            Profile picture{" "}
            {avatarRequired ? (
              <span className="text-red-600">*</span>
            ) : (
              <span className="text-xs font-normal text-slate-500">
                (Optional)
              </span>
            )}
          </label>
          <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center">
            {preview ? (
              <img
                src={preview}
                alt="Preview"
                className="h-14 w-14 shrink-0 rounded-full object-cover ring-2 ring-brand-600"
              />
            ) : isEditing && !removeExistingAvatar ? (
              <Avatar user={initial} size="md" />
            ) : (
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-slate-100 text-xs text-slate-500">
                None
              </div>
            )}
            <input
              id="user-avatar"
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={handleFileChange}
              className="w-full text-sm text-slate-600 file:mr-3 file:min-h-10 file:rounded-lg file:border-0 file:bg-brand-600 file:px-3 file:font-semibold file:text-white hover:file:bg-brand-700"
            />
          </div>
          {isEditing &&
            form.role === "admin" &&
            initial?.avatar_path &&
            !avatar && (
              <label className="inline-flex items-center gap-2 text-xs text-slate-600">
                <input
                  type="checkbox"
                  checked={removeExistingAvatar}
                  onChange={(e) => setRemoveExistingAvatar(e.target.checked)}
                />
                Remove current profile picture
              </label>
            )}
          {errors.avatar && (
            <p className="text-sm text-red-600">{errors.avatar}</p>
          )}
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <Button type="submit" disabled={submitting}>
            {submitting ? "Saving..." : submitLabel}
          </Button>
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
          </Button>
        </div>
      </form>
    </Card>
  );
}
