import { ensureDatabase, testConnection } from "./db.js";
import { createUsersTable } from "../models/userModel.js";
import {
  createDestinationsTable,
  seedDestinations,
} from "../models/destinationModel.js";
import {
  createPackageTables,
  seedPackages,
} from "../models/packageModel.js";
import { seedAdmin } from "./seedAdmin.js";

export async function initDb() {
  await ensureDatabase();
  await testConnection();
  await createUsersTable();
  await createDestinationsTable();
  await seedDestinations();
  await createPackageTables();
  await seedPackages();
  await seedAdmin();
}
