const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const DESTINATION_CATEGORIES = [
  "Adventure",
  "Cultural",
  "Nature",
  "Wildlife",
  "Honeymoon",
];

export function validateRegister(body) {
  const { name, email, password } = body ?? {};
  if (
    typeof name !== "string" ||
    typeof email !== "string" ||
    typeof password !== "string"
  ) {
    return "Name, email and password are required";
  }
  if (name.trim().length < 2) {
    return "Name must be at least 2 characters";
  }
  if (!EMAIL_REGEX.test(email.trim())) {
    return "Email is not valid";
  }
  if (password.length < 8) {
    return "Password must be at least 8 characters";
  }
  if (password.length > 72) {
    return "Password must be at most 72 characters";
  }
  return null;
}

export function validateLogin(body) {
  const { email, password } = body ?? {};
  if (
    typeof email !== "string" ||
    typeof password !== "string" ||
    !email.trim() ||
    !password
  ) {
    return "Email and password are required";
  }
  return null;
}

// Used for both create (POST) and full update (PUT) of a destination.
export function validateDestination(body) {
  const { name, category, region, price, description } = body ?? {};
  if (typeof name !== "string" || name.trim().length < 2) {
    return "Name is required and must be at least 2 characters";
  }
  if (
    typeof category !== "string" ||
    !DESTINATION_CATEGORIES.some(
      (c) => c.toLowerCase() === category.trim().toLowerCase(),
    )
  ) {
    return `Category must be one of: ${DESTINATION_CATEGORIES.join(", ")}`;
  }
  if (region !== undefined && typeof region !== "string") {
    return "Region must be text";
  }
  if (typeof price !== "number" || !Number.isFinite(price) || price <= 0) {
    return "Price (starting price in USD) must be a number greater than 0";
  }
  if (description !== undefined && typeof description !== "string") {
    return "Description must be text";
  }
  return null;
}

export function validatePackage(body) {
  const { code, title, destination, days, price } = body ?? {};
  if (
    typeof code !== "string" ||
    typeof title !== "string" ||
    typeof destination !== "string"
  ) {
    return "Code, title, and destination must be text";
  }
  if (code.trim().length < 2 || code.trim().length > 20) {
    return "Code must be 2 to 20 characters";
  }
  if (title.trim().length < 2) {
    return "Title must be at least 2 characters";
  }
  if (destination.trim().length < 2) {
    return "Destination must be at least 2 characters";
  }
  if (!Number.isInteger(days) || days < 1 || days > 30) {
    return "Days must be a whole number from 1 to 30";
  }
  if (!Number.isInteger(price) || price <= 0) {
    return "Price must be a whole number greater than 0";
  }
  return null;
}

export function validateProfileUpdate(body) {
  const { name, email, password } = body ?? {};
  if (typeof name !== "string" || typeof email !== "string") {
    return "Name and email are required";
  }
  if (name.trim().length < 2) {
    return "Name must be at least 2 characters";
  }
  if (!EMAIL_REGEX.test(email.trim())) {
    return "Email is not valid";
  }
  if (password !== undefined && password !== "") {
    if (typeof password !== "string" || password.length < 8) {
      return "Password must be at least 8 characters";
    }
    if (password.length > 72) {
      return "Password must be at most 72 characters";
    }
  }
  return null;
}

export function validateAdminUser(body, { requirePassword = true } = {}) {
  const { name, email, password, role } = body ?? {};
  if (typeof name !== "string" || name.trim().length < 2) {
    return "Name must be at least 2 characters";
  }
  if (typeof email !== "string" || !EMAIL_REGEX.test(email.trim())) {
    return "Email is not valid";
  }
  if (role !== "user" && role !== "admin") {
    return "Role must be either user or admin";
  }
  if (requirePassword || (password !== undefined && password !== "")) {
    if (typeof password !== "string" || password.length < 8) {
      return "Password must be at least 8 characters";
    }
    if (password.length > 72) {
      return "Password must be at most 72 characters";
    }
  }
  return null;
}
