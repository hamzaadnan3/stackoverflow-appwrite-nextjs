import { Client, Databases, Avatars, Users, Storage } from "node-appwrite";
import env from "@/env";

//initialize the client
const client = new Client();

client
  .setEndpoint(env.appwrite.endpoint)
  .setProject(env.appwrite.projectId)
  .setKey(env.appwrite.projectId);

const databases = new Databases(client);
const storage = new Storage(client);
const avatars = new Avatars(client);
const users = new Users(client);

export { client, databases, storage, avatars, users };
