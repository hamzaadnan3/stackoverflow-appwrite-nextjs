import { tables } from "@/models/server/config";
import { votesCollection } from "../name";
import env from "@/env";
import { Permission, Role } from "node-appwrite";

export default async function createVoteCollection() {
  await tables.createTable({
    databaseId: env.appwrite.databaseId,
    name: votesCollection,
    tableId: votesCollection,
    columns: [
      {
        key: "voteById",
        type: "varchar",
        required: true,
      },
      {
        key: "typeId",
        type: "varchar",
        required: true,
      },
      {
        key: "type",
        type: "enum",
        elements: ["answer", "question"],

        required: true,
      },
      {
        key: "voteStatus",
        type: "enum",
        elements: ["upvote", "downvote"],

        required: true,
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
      Permission.read(Role.users()), // auth-user can read
      Permission.create(Role.users()), // auth-user can create
      Permission.update(Role.users()), // auth-user can update
      Permission.delete(Role.users()), // auth-user can delete
    ],
  });
}
