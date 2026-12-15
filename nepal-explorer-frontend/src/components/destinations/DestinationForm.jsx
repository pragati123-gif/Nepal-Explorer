import { useState } from "react";
import Card from "../ui/Card";
import Input from "../ui/Input";
import Button from "../ui/Button";
import Alert from "../ui/Alert";
import {
  DESTINATION_CATEGORIES,
  validateDestination,
} from "../../utils/validators";

export default function DestinationForm({
  initial,
  title,
  submitLabel,
  onSubmit,
  onCancel,
}) {
  const [form, setForm] = useState({
    name: initial?.name ?? "",
    category: initial?.category ?? DESTINATION_CATEGORIES[0],
    region: initial?.region ?? "",
    price: initial?.price !== undefined ? String(initial.price) : "",
    description: initial?.description ?? "",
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
    const nextErrors = validateDestination(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    try {
      await onSubmit({
        name: form.name.trim(),
        category: form.category.trim(),
        region: form.region.trim(),
        price: Number(form.price),
        description: form.description.trim(),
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
            id="destination-name"
            name="name"
            label="Destination name"
            placeholder="For example Pokhara"
            value={form.name}
            onChange={handleChange}
            error={errors.name}
          />
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="destination-category"
              className="text-sm font-medium text-slate-700"
            >
              Category
            </label>
            <select
              id="destination-category"
              name="category"
              value={form.category}
              onChange={handleChange}
              className="min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 text-base text-slate-900 focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
            >
              {DESTINATION_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
            {errors.category && (
              <p className="text-sm text-red-600">{errors.category}</p>
            )}
          </div>
          <Input
            id="destination-region"
            name="region"
            label="Region / Province"
            placeholder="For example Gandaki Province"
            value={form.region}
            onChange={handleChange}
            error={errors.region}
          />
          <Input
            id="destination-price"
            name="price"
            type="number"
            min="1"
            label="Starting price (USD)"
            placeholder="For example 50"
            value={form.price}
            onChange={handleChange}
            error={errors.price}
          />
        </div>
        <Input
          id="destination-description"
          name="description"
          label="Description"
          placeholder="Short description of the destination"
          value={form.description}
          onChange={handleChange}
          error={errors.description}
        />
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
