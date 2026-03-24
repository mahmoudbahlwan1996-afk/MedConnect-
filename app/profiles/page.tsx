import { Container } from "@/components/Container";
import { ProfileCard } from "@/components/ProfileCard";
import { ProfileFilters } from "@/components/ProfileFilters";
import { Profile } from "@/types/database";

const sampleProfiles: Profile[] = [
  {
    id: "1",
    user_id: "user_1",
    display_name: "Lina",
    age: 26,
    gender: "female",
    city: "Berlin",
    state: "Berlin",
    bio: "Designer who loves coffee, libraries, and exploring new cities.",
    intentions: "serious",
    telegram_username: null,
    created_at: new Date().toISOString(),
    is_banned: false
  },
  {
    id: "2",
    user_id: "user_2",
    display_name: "Omar",
    age: 30,
    gender: "male",
    city: "Hamburg",
    state: "Hamburg",
    bio: "Engineer, fluent in Arabic and German, looking to meet kind people.",
    intentions: "friendship",
    telegram_username: null,
    created_at: new Date().toISOString(),
    is_banned: false
  }
];

type ProfilesPageProps = {
  searchParams: {
    city?: string;
    state?: string;
    minAge?: string;
    maxAge?: string;
  };
};

export default function ProfilesPage({ searchParams }: ProfilesPageProps) {
  return (
    <Container className="py-12">
      <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
        <ProfileFilters {...searchParams} />
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">Browse profiles</h1>
          <p className="mt-2 text-sm text-slate-600">
            Filter by city, state, and age range. Profiles are hidden if either user blocks the other.
          </p>
          <div className="mt-6 grid gap-4">
            {sampleProfiles.map((profile) => (
              <ProfileCard key={profile.id} profile={profile} />
            ))}
          </div>
        </div>
      </div>
    </Container>
  );
}
