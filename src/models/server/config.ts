import {
  Client,
  Databases,
  Avatars,
  Users,
  Storage,
  TablesDB,
} from "node-appwrite";
import env from "@/env";

//initialize the client
const client = new Client();

client
  .setEndpoint(env.appwrite.endpoint)
  .setProject(env.appwrite.projectId)
  .setKey(env.appwrite.apiKey);

const databases = new Databases(client);
const storage = new Storage(client);
const avatars = new Avatars(client);
const users = new Users(client);
const tables = new TablesDB(client);

export { client, databases, storage, avatars, users, tables };
