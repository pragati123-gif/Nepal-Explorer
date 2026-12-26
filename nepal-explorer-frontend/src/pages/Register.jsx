import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthCard from "../components/auth/AuthCard";
import Alert from "../components/ui/Alert";
import Input from "../components/ui/Input";
import PasswordInput from "../components/ui/PasswordInput";
import Button from "../components/ui/Button";
import { useAuth } from "../hooks/useAuth";
import { validateRegister } from "../utils/validators";

const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_SIZE = 2 * 1024 * 1024;

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [avatar, setAvatar] = useState(null);
  const [preview, setPreview] = useState("");
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleAvatarChange(e) {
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
    setPreview(URL.createObjectURL(chosen));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setServerError("");
    const nextErrors = validateRegister(form);
    if (!avatar) {
      nextErrors.avatar = "Profile picture is required";
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    try {
      const payload = new FormData();
      payload.append("name", form.name.trim());
      payload.append("email", form.email.trim());
      payload.append("password", form.password);
      payload.append("avatar", avatar);
      await register(payload);
      navigate("/login", { state: { registered: true } });
    } catch (error) {
      setServerError(error.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AuthCard
      title="Create your account"
      subtitle="Join Nepal Explorer in under a minute"
      footer={
        <>
          Already have an account?{" "}
          <Link to="/login" className="font-semibold text-brand-700">
            Log in
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
        <Alert>{serverError}</Alert>
        <Input
          id="name"
          name="name"
          label="Full name"
          placeholder="Your name"
          autoComplete="name"
          value={form.name}
          onChange={handleChange}
          error={errors.name}
        />
        <Input
          id="email"
          name="email"
          type="email"
          label="Email"
          placeholder="you@example.com"
          autoComplete="email"
          value={form.email}
          onChange={handleChange}
          error={errors.email}
        />
        <PasswordInput
          id="password"
          name="password"
          label="Password"
          autoComplete="new-password"
          value={form.password}
          onChange={handleChange}
          error={errors.password}
        />
        <PasswordInput
          id="confirmPassword"
          name="confirmPassword"
          label="Confirm password"
          autoComplete="new-password"
          value={form.confirmPassword}
          onChange={handleChange}
          error={errors.confirmPassword}
        />

        <div className="flex flex-col gap-2">
          <label
            htmlFor="register-avatar"
            className="text-sm font-medium text-slate-700"
          >
            Profile picture <span className="text-red-600">*</span>
          </label>
          <div className="flex items-center gap-3">
            {preview ? (
              <img
                src={preview}
                alt="Selected profile preview"
                className="h-14 w-14 shrink-0 rounded-full object-cover ring-2 ring-brand-600"
              />
            ) : (
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-slate-100 text-xs font-medium text-slate-500">
                Photo
              </div>
            )}
            <input
              id="register-avatar"
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={handleAvatarChange}
              className="w-full text-sm text-slate-600 file:mr-3 file:min-h-10 file:rounded-lg file:border-0 file:bg-brand-600 file:px-3 file:font-semibold file:text-white hover:file:bg-brand-700"
            />
          </div>
          {errors.avatar && (
            <p className="text-sm text-red-600">{errors.avatar}</p>
          )}
          <p className="text-xs text-slate-500">
            Required for traveller accounts. JPG, PNG or WebP up to 2 MB.
          </p>
        </div>

        <Button type="submit" className="w-full" disabled={submitting}>
          {submitting ? "Creating account..." : "Create account"}
        </Button>
      </form>
    </AuthCard>
  );
}
