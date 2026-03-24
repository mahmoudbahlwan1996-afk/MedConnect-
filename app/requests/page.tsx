import { Container } from "@/components/Container";
import { RequestList } from "@/components/RequestList";
import { ContactRequest, Profile } from "@/types/database";

const profileSample: Profile = {
  id: "3",
  user_id: "user_3",
  display_name: "Hadi",
  age: 28,
  gender: "male",
  city: "Munich",
  state: "Bavaria",
  bio: "Love football and cooking Syrian food.",
  intentions: "friendship",
  telegram_username: null,
  created_at: new Date().toISOString(),
  is_banned: false
};

const incoming: (ContactRequest & { profile: Profile })[] = [
  {
    id: "req_1",
    requester_user_id: "user_3",
    receiver_user_id: "current_user",
    status: "pending",
    created_at: new Date().toISOString(),
    profile: profileSample
  }
];

const outgoing: (ContactRequest & { profile: Profile })[] = [
  {
    id: "req_2",
    requester_user_id: "current_user",
    receiver_user_id: "user_2",
    status: "accepted",
    created_at: new Date().toISOString(),
    profile: {
      ...profileSample,
      id: "4",
      display_name: "Maya",
      city: "Frankfurt",
      state: "Hesse",
      intentions: "serious"
    }
  }
];

export default function RequestsPage() {
  return (
    <Container className="py-12">
      <h1 className="text-2xl font-semibold text-slate-900">Contact requests</h1>
      <p className="mt-2 text-sm text-slate-600">
        Telegram usernames are shown only after a request is accepted.
      </p>
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <RequestList title="Incoming" requests={incoming} showActions />
        <RequestList title="Outgoing" requests={outgoing} />
      </div>
    </Container>
  );
}
