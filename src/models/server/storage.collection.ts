import { storage } from "@/models/server/config";
import { questionStorageBucket } from "../name";
import { Permission, Role } from "node-appwrite";

export const createOrGetStorageBucket = async () => {
  try {
    await storage.getBucket(questionStorageBucket);
    console.log("storage connected");
  } catch (error) {
    try {
      await storage.createBucket({
        bucketId: questionStorageBucket,
        name: questionStorageBucket,
        permissions: [
          Permission.read(Role.any()),
          Permission.read(Role.users()),
          Permission.create(Role.users()),
          Permission.update(Role.users()),
          Permission.delete(Role.users()),
        ],
        fileSecurity: false,
        enabled: undefined,
        maximumFileSize: undefined,
        allowedFileExtensions: ["jpeg", "png", "jpg", "gif", "webp"],
      });
      console.log("storage created");
      console.log("storage connected");
    } catch (error) {
      console.error("Error creating or connecting storage", error);
    }
  }
};
