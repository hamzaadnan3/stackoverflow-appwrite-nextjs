import env from "@/env";
import { tables } from "./config";
import {
  answersCollection,
  commentsCollection,
  questionsCollection,
  votesCollection,
} from "../name";
import createQuestionCollection from "./question.collection";
import createVoteCollection from "./vote.collection";
import createAnswerCollection from "./answer.collection";
import createCommentCollection from "./comment.collection";

export const getDatabaseCollection = async () => {
  try {
    await tables.getTable({
      databaseId: env.appwrite.databaseId,
      tableId: questionsCollection,
    });
    await tables.getTable({
      databaseId: env.appwrite.databaseId,
      tableId: commentsCollection,
    });
    await tables.getTable({
      databaseId: env.appwrite.databaseId,
      tableId: votesCollection,
    });
    await tables.getTable({
      databaseId: env.appwrite.databaseId,
      tableId: answersCollection,
    });
  } catch (error) {
    await createAnswerCollection();
    await createCommentCollection();
    await createQuestionCollection();
    await createVoteCollection();
  }
};
