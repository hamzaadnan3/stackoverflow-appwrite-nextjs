import { tables } from "@/models/server/config";
import { answersCollection, questionsCollection } from "../name";
import env from "@/env";
import { Permission, Role } from "node-appwrite";

export default async function createAnswerCollection() {
  await tables.createTable({
    databaseId: env.appwrite.databaseId,
    name: answersCollection,
    tableId: answersCollection,
    columns: [
      {
        key: "content",
        type: "text",
        required: true,
      },
      {
        key: "authorId",
        type: "varchar",
        size: 50,
        required: true,
      },
      {
        key: "questionId",
        type: "relationship",
        relatedTableId: questionsCollection,
        relationType: "One-to-many",
        twoWay: true,
        twoWayKey: "items",
        onDelete: "cascade",
        required: true,
      },
    ],

    permissions: [
      Permission.read(Role.any()), // auth-user can read

      Permission.read(Role.users()), // auth-user can read
      Permission.create(Role.users()), // auth-user can create
      Permission.update(Role.users()), // auth-user can update
      Permission.delete(Role.users()), // auth-user can delete
    ],
  });
}
