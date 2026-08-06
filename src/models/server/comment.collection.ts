import { tables } from "@/models/server/config";
import { commentsCollection } from "../name";
import env from "@/env";
import { Permission, Role } from "node-appwrite";

export default async function createCommentCollection() {
  await tables.createTable({
    databaseId: env.appwrite.databaseId,
    name: commentsCollection,
    tableId: commentsCollection,
    columns: [
      {
        key: "content",
        type: "text",
        required: true,
      },
      {
        key: "type",
        type: "enum",
        elements: ["answer", "question"],
        required: true,
      },
      {
        key: "authorId",
        type: "varchar",
        required: true,
      },
      {
        key: "typeId",
        type: "varchar",
        required: true,
      },
    ],

    permissions: [
      Permission.read(Role.users()), // auth-user can read
      Permission.create(Role.users()), // auth-user can create
      Permission.update(Role.users()), // auth-user can update
      Permission.delete(Role.users()), // auth-user can delete
    ],
  });
}
