import { AppError } from "../utils/AppError.js";
import { validateDestination } from "../utils/validator.js";
import * as Destination from "../models/destinationModel.js";

function parseId(value) {
  const id = Number(value);
  if (!Number.isInteger(id) || id < 1) {
    throw new AppError("Invalid destination id", 400);
  }
  return id;
}

// GET /api/destinations?search=pok&category=Cultural
export async function getDestinations(req, res) {
  const { search, category } = req.query;
  const destinations = await Destination.findAll({ category, search });
  res.json(destinations);
}

export async function getDestinationById(req, res) {
  const destination = await Destination.findById(parseId(req.params.id));
  if (!destination) {
    throw new AppError("Destination not found", 404);
  }
  res.json(destination);
}

export async function createDestination(req, res) {
  const error = validateDestination(req.body);
  if (error) {
    throw new AppError(error, 400);
  }
  const { name, category, region = "", price, description = "" } = req.body;
  const destination = await Destination.create({
    name: name.trim(),
    category: category.trim(),
    region: region.trim(),
    price,
    description: description.trim(),
  });
  res.status(201).json(destination);
}

export async function updateDestination(req, res) {
  const id = parseId(req.params.id);
  const error = validateDestination(req.body);
  if (error) {
    throw new AppError(error, 400);
  }
  const { name, category, region = "", price, description = "" } = req.body;
  const destination = await Destination.update(id, {
    name: name.trim(),
    category: category.trim(),
    region: region.trim(),
    price,
    description: description.trim(),
  });
  if (!destination) {
    throw new AppError("Destination not found", 404);
  }
  res.json(destination);
}

export async function deleteDestination(req, res) {
  const destination = await Destination.remove(parseId(req.params.id));
  if (!destination) {
    throw new AppError("Destination not found", 404);
  }
  res.json({ message: "Destination deleted", destination });
}
