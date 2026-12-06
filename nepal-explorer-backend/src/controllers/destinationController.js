import { destinations, generateId } from "../data/destinationData.js";
import { AppError } from "../utils/AppError.js";
import { validateDestination } from "../utils/validator.js";

// GET /api/destinations?search=pok&category=Cultural
// Supports the project's "search and filter destinations" feature.
export function getDestinations(req, res) {
  const { search, category } = req.query;
  let result = destinations;

  if (category && category.toLowerCase() !== "all") {
    result = result.filter(
      (d) => d.category.toLowerCase() === String(category).toLowerCase(),
    );
  }

  if (search) {
    const term = String(search).trim().toLowerCase();
    result = result.filter(
      (d) =>
        d.name.toLowerCase().includes(term) ||
        d.region.toLowerCase().includes(term) ||
        d.description.toLowerCase().includes(term),
    );
  }

  res.json(result);
}

export function getDestinationById(req, res) {
  const id = Number(req.params.id);
  const destination = destinations.find((d) => d.id === id);
  if (!destination) {
    throw new AppError("Destination not found", 404);
  }
  res.json(destination);
}

export function createDestination(req, res) {
  const error = validateDestination(req.body);
  if (error) {
    throw new AppError(error, 400);
  }
  const { name, category, region = "", price, description = "" } = req.body;
  const newDestination = {
    id: generateId(),
    name: name.trim(),
    category: category.trim(),
    region: region.trim(),
    price,
    description: description.trim(),
  };
  destinations.push(newDestination);
  res.status(201).json(newDestination);
}

export function updateDestination(req, res) {
  const id = Number(req.params.id);
  const destination = destinations.find((d) => d.id === id);
  if (!destination) {
    throw new AppError("Destination not found", 404);
  }

  const error = validateDestination(req.body);
  if (error) {
    throw new AppError(error, 400);
  }

  const { name, category, region = "", price, description = "" } = req.body;
  destination.name = name.trim();
  destination.category = category.trim();
  destination.region = region.trim();
  destination.price = price;
  destination.description = description.trim();

  res.json(destination);
}

export function deleteDestination(req, res) {
  const id = Number(req.params.id);
  const index = destinations.findIndex((d) => d.id === id);
  if (index === -1) {
    throw new AppError("Destination not found", 404);
  }
  const removed = destinations.splice(index, 1)[0];
  res.json({ message: "Destination deleted", destination: removed });
}
