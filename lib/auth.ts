import { auth, currentUser } from "@clerk/nextjs/server";

export const getCurrentUserId = () => {
  const { userId } = auth();
  return userId;
};

export const getCurrentUser = async () => {
  return currentUser();
};
