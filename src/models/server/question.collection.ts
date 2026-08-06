import { tables, users } from "@/models/server/config";
import { questionsCollection } from "../name";
import env from "@/env";
import { Permission, Role } from "node-appwrite";

export default async function createQuestionCollection() {
  await tables.createTable({
    databaseId: env.appwrite.databaseId,
    name: questionsCollection,
    tableId: questionsCollection,
    columns: [
      {
        key: "title",
        type: "varchar",
        size: 255,
        required: true,
      },
      {
        key: "content",
        type: "text",
        required: true,
      },
      {
        key: "authorId",
        type: "varchar",
        required: true,
      },
      {
        key: "tags",
        type: "varchar",
        size: 50,
        required: true,
        undefined: true,
        Array: true,
      },
      {
        key: "attachmentId",
        type: "varchar",
        size: 50,
        required: false,
      },
    ],
    indexes: [
      {
        key: "title_index",
        type: "fulltext",
        attributes: ["title"],
      },
    ],
    permissions: [
      Permission.read(Role.any()), // Anyone can view this row
      Permission.read(Role.users()), // auth-user can read
      Permission.create(Role.users()), // auth-user can create
      Permission.update(Role.users()), // auth-user can update
      Permission.delete(Role.users()), // auth-user can delete
    ],
  });
}
