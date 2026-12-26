export const DESTINATION_CATEGORIES = [
  "Adventure",
  "Cultural",
  "Nature",
  "Wildlife",
  "Honeymoon",
];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateLogin({ email, password }) {
  const errors = {};
  if (!email.trim()) {
    errors.email = "Email is required";
  } else if (!EMAIL_REGEX.test(email.trim())) {
    errors.email = "Enter a valid email address";
  }
  if (!password) {
    errors.password = "Password is required";
  }
  return errors;
}

export function validateRegister({ name, email, password, confirmPassword }) {
  const errors = {};
  if (name.trim().length < 2) {
    errors.name = "Name must be at least 2 characters";
  }
  if (!email.trim()) {
    errors.email = "Email is required";
  } else if (!EMAIL_REGEX.test(email.trim())) {
    errors.email = "Enter a valid email address";
  }
  if (password.length < 8) {
    errors.password = "Password must be at least 8 characters";
  } else if (password.length > 72) {
    errors.password = "Password must be at most 72 characters";
  }
  if (confirmPassword !== password) {
    errors.confirmPassword = "Passwords do not match";
  }
  return errors;
}

export function validateDestination({ name, category, price }) {
  const errors = {};

  if (!name || name.trim().length < 2) {
    errors.name = "Name must be at least 2 characters";
  }

  if (
    !category ||
    !DESTINATION_CATEGORIES.some(
      (c) => c.toLowerCase() === category.trim().toLowerCase(),
    )
  ) {
    errors.category = "Select a valid category";
  }

  const parsedPrice = Number(price);
  if (!Number.isFinite(parsedPrice) || parsedPrice <= 0) {
    errors.price = "Price must be a number greater than 0";
  }

  return errors;
}

export function validatePackage({ code, title, destination, days, price }) {
  const errors = {};
  if (!code || code.trim().length < 2 || code.trim().length > 20) {
    errors.code = "Code must be 2 to 20 characters";
  }
  if (!title || title.trim().length < 2) {
    errors.title = "Title must be at least 2 characters";
  }
  if (!destination || destination.trim().length < 2) {
    errors.destination = "Destination must be at least 2 characters";
  }
  const parsedDays = Number(days);
  if (!Number.isInteger(parsedDays) || parsedDays < 1 || parsedDays > 30) {
    errors.days = "Days must be a whole number from 1 to 30";
  }
  const parsedPrice = Number(price);
  if (!Number.isInteger(parsedPrice) || parsedPrice <= 0) {
    errors.price = "Price must be a whole number greater than 0";
  }
  return errors;
}

export function validateProfileUpdate({ name, email, password }) {
  const errors = {};
  if (!name || name.trim().length < 2) {
    errors.name = "Name must be at least 2 characters";
  }
  if (!email || !email.trim()) {
    errors.email = "Email is required";
  } else if (!EMAIL_REGEX.test(email.trim())) {
    errors.email = "Enter a valid email address";
  }
  if (password) {
    if (password.length < 8) {
      errors.password = "Password must be at least 8 characters";
    } else if (password.length > 72) {
      errors.password = "Password must be at most 72 characters";
    }
  }
  return errors;
}

export function validateAdminUser(
  { name, email, password, role },
  { requirePassword = true } = {},
) {
  const errors = {};
  if (!name || name.trim().length < 2) {
    errors.name = "Name must be at least 2 characters";
  }
  if (!email || !email.trim()) {
    errors.email = "Email is required";
  } else if (!EMAIL_REGEX.test(email.trim())) {
    errors.email = "Enter a valid email address";
  }
  if (role !== "user" && role !== "admin") {
    errors.role = "Select a valid role";
  }
  if (requirePassword || password) {
    if (!password || password.length < 8) {
      errors.password = "Password must be at least 8 characters";
    } else if (password.length > 72) {
      errors.password = "Password must be at most 72 characters";
    }
  }
  return errors;
}
