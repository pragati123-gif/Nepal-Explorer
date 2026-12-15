import { ensureDatabase, testConnection } from "./db.js";
import { createUsersTable } from "../models/userModel.js";
import {
  createDestinationsTable,
  seedDestinations,
} from "../models/destinationModel.js";
import { seedAdmin } from "./seedAdmin.js";

export async function initDb() {
  await ensureDatabase();
  await testConnection();
  await createUsersTable();
  await createDestinationsTable();
  await seedDestinations();
  await seedAdmin();
}
