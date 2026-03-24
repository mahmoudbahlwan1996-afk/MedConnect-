export type Profile = {
  id: string;
  user_id: string;
  display_name: string;
  age: number;
  gender: string | null;
  city: string;
  state: string;
  bio: string;
  intentions: string;
  telegram_username: string | null;
  created_at: string;
  is_banned: boolean;
};

export type ContactRequest = {
  id: string;
  requester_user_id: string;
  receiver_user_id: string;
  status: "pending" | "accepted" | "rejected";
  created_at: string;
};

export type Block = {
  id: string;
  blocker_user_id: string;
  blocked_user_id: string;
  created_at: string;
};

export type Report = {
  id: string;
  reporter_user_id: string;
  reported_user_id: string;
  reason: string;
  message: string | null;
  created_at: string;
  status: "open" | "reviewed" | "actioned";
};
