const env = {
  appwrite: {
    projectId: String(process.env.NEXT_PUBLIC_APPWRITE_PROJECT_ID),
    endpoint: String(process.env.NEXT_PUBLIC_APPWRITE_ENDPOINT),
    projectName: String(process.env.NEXT_PUBLIC_APPWRITE_PROJECT_NAME),
    apiKey: String(process.env.NEXT_PUBLIC_APPWRITE_API_KEY),
  },
};

export default env;
