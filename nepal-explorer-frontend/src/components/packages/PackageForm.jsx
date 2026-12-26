import { useState } from "react";
import Card from "../ui/Card";
import Input from "../ui/Input";
import Button from "../ui/Button";
import Alert from "../ui/Alert";
import { validatePackage } from "../../utils/validators";

export default function PackageForm({
  initial,
  title,
  submitLabel,
  onSubmit,
  onCancel,
}) {
  const [form, setForm] = useState({
    code: initial?.code ?? "",
    title: initial?.title ?? "",
    destination: initial?.destination ?? "",
    days: initial ? String(initial.days) : "",
    price: initial ? String(initial.price) : "",
  });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setServerError("");
    const nextErrors = validatePackage(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    try {
      await onSubmit({
        code: form.code.trim(),
        title: form.title.trim(),
        destination: form.destination.trim(),
        days: Number(form.days),
        price: Number(form.price),
      });
    } catch (error) {
      setServerError(error.message);
    } finally {
      setSubmitting(false);
    }
  }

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
            id="package-code"
            name="code"
            label="Package code"
            placeholder="For example EBC14"
            value={form.code}
            onChange={handleChange}
            error={errors.code}
          />
          <Input
            id="package-destination"
            name="destination"
            label="Destination"
            placeholder="Pokhara, Everest Region..."
            value={form.destination}
            onChange={handleChange}
            error={errors.destination}
          />
        </div>
        <Input
          id="package-title"
          name="title"
          label="Package title"
          placeholder="Everest Base Camp Trek"
          value={form.title}
          onChange={handleChange}
          error={errors.title}
        />
        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            id="package-days"
            name="days"
            type="number"
            inputMode="numeric"
            min="1"
            max="30"
            label="Duration (days, 1 to 30)"
            value={form.days}
            onChange={handleChange}
            error={errors.days}
          />
          <Input
            id="package-price"
            name="price"
            type="number"
            inputMode="numeric"
            min="1"
            label="Price (USD)"
            value={form.price}
            onChange={handleChange}
            error={errors.price}
          />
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
