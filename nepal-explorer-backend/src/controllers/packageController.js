import { AppError } from "../utils/AppError.js";
import { validatePackage } from "../utils/validator.js";
import { removeUpload, uploadPath } from "../utils/files.js";
import * as Package from "../models/packageModel.js";

function parseId(value) {
  const id = Number(value);
  if (!Number.isInteger(id) || id < 1) {
    throw new AppError("Invalid package id", 400);
  }
  return id;
}

async function getPackageOr404(id) {
  const pkg = await Package.findById(id);
  if (!pkg) {
    throw new AppError("Package not found", 404);
  }
  return pkg;
}

function publicPackage(pkg) {
  const { itinerary_path: itineraryPath, ...rest } = pkg;
  return { ...rest, has_itinerary: Boolean(itineraryPath) };
}

export async function listPackages(req, res) {
  res.json(await Package.findAll(req.user.id));
}

export async function getPackage(req, res) {
  const pkg = await getPackageOr404(parseId(req.params.id));
  res.json(publicPackage(pkg));
}

export async function createPackage(req, res) {
  const error = validatePackage(req.body);
  if (error) {
    throw new AppError(error, 400);
  }
  const { code, title, destination, days, price } = req.body;
  try {
    const pkg = await Package.create(
      code.trim().toUpperCase(),
      title.trim(),
      destination.trim(),
      days,
      price,
    );
    res.status(201).json(publicPackage(pkg));
  } catch (err) {
    if (err.code === "23505") {
      throw new AppError("Package code already exists", 409);
    }
    throw err;
  }
}

export async function updatePackage(req, res) {
  const id = parseId(req.params.id);
  const error = validatePackage(req.body);
  if (error) {
    throw new AppError(error, 400);
  }
  const { code, title, destination, days, price } = req.body;
  try {
    const pkg = await Package.update(
      id,
      code.trim().toUpperCase(),
      title.trim(),
      destination.trim(),
      days,
      price,
    );
    if (!pkg) {
      throw new AppError("Package not found", 404);
    }
    res.json(publicPackage(pkg));
  } catch (err) {
    if (err.code === "23505") {
      throw new AppError("Package code already exists", 409);
    }
    throw err;
  }
}

export async function deletePackage(req, res) {
  const pkg = await Package.remove(parseId(req.params.id));
  if (!pkg) {
    throw new AppError("Package not found", 404);
  }
  await removeUpload(pkg.itinerary_path);
  res.json({ message: "Package deleted" });
}

export async function uploadItinerary(req, res) {
  if (!req.file) {
    throw new AppError("Choose a PDF to upload", 400);
  }
  const newPath = `documents/${req.file.filename}`;
  try {
    const pkg = await getPackageOr404(parseId(req.params.id));
    const updated = await Package.setItinerary(pkg.id, newPath);
    await removeUpload(pkg.itinerary_path);
    res.json({
      message: "Itinerary uploaded",
      package: publicPackage(updated),
    });
  } catch (error) {
    await removeUpload(newPath);
    throw error;
  }
}

export async function deleteItinerary(req, res) {
  const pkg = await getPackageOr404(parseId(req.params.id));
  const updated = await Package.setItinerary(pkg.id, null);
  await removeUpload(pkg.itinerary_path);
  res.json({
    message: "Itinerary removed",
    package: publicPackage(updated),
  });
}

export async function downloadItinerary(req, res, next) {
  const pkg = await getPackageOr404(parseId(req.params.id));
  if (!pkg.itinerary_path) {
    throw new AppError("This package has no itinerary PDF", 404);
  }
  const allowed =
    req.user.role === "admin" ||
    (await Package.isBooked(req.user.id, pkg.id));
  if (!allowed) {
    throw new AppError("Book this package to open its itinerary PDF", 403);
  }
  res.sendFile(
    uploadPath(pkg.itinerary_path),
    {
      headers: {
        "Content-Disposition": `inline; filename="${pkg.code}.pdf"`,
      },
    },
    (err) => {
      if (err && !res.headersSent) {
        next(new AppError("File not found", 404));
      }
    },
  );
}

export async function bookPackage(req, res) {
  const pkg = await getPackageOr404(parseId(req.params.id));
  try {
    const booking = await Package.book(req.user.id, pkg.id);
    res.status(201).json({ message: `Booked ${pkg.title}`, booking });
  } catch (error) {
    if (error.code === "23505") {
      throw new AppError("You have already booked this package", 409);
    }
    throw error;
  }
}

export async function cancelBooking(req, res) {
  const pkg = await getPackageOr404(parseId(req.params.id));
  const removed = await Package.cancelBooking(req.user.id, pkg.id);
  if (!removed) {
    throw new AppError("You have not booked this package", 404);
  }
  res.json({ message: `Booking cancelled for ${pkg.title}` });
}

export async function listBookedUsers(req, res) {
  const pkg = await getPackageOr404(parseId(req.params.id));
  res.json(await Package.listBookedUsers(pkg.id));
}
