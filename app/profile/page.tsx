import { Container } from "@/components/Container";

export default function ProfilePage() {
  return (
    <Container className="py-12">
      <div className="max-w-2xl">
        <h1 className="text-2xl font-semibold text-slate-900">Your profile</h1>
        <p className="mt-2 text-sm text-slate-600">
          Complete your profile to browse and connect. Age 18+ is required and verified server-side.
        </p>
        <form className="mt-6 grid gap-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <div>
            <label htmlFor="displayName">Display name</label>
            <input id="displayName" name="displayName" placeholder="Your nickname" required />
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label htmlFor="age">Age (18+)</label>
              <input id="age" name="age" type="number" min={18} required />
            </div>
            <div>
              <label htmlFor="gender">Gender (optional)</label>
              <select id="gender" name="gender" defaultValue="">
                <option value="">Prefer not to say</option>
                <option value="female">Female</option>
                <option value="male">Male</option>
                <option value="non-binary">Non-binary</option>
              </select>
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label htmlFor="city">City</label>
              <input id="city" name="city" placeholder="Berlin" required />
            </div>
            <div>
              <label htmlFor="state">State</label>
              <input id="state" name="state" placeholder="Berlin" required />
            </div>
          </div>
          <div>
            <label htmlFor="intentions">Intentions</label>
            <select id="intentions" name="intentions" required>
              <option value="serious">Serious</option>
              <option value="friendship">Friendship</option>
              <option value="community">Community</option>
            </select>
          </div>
          <div>
            <label htmlFor="bio">Bio</label>
            <textarea id="bio" name="bio" rows={4} placeholder="Share a short intro" required />
          </div>
          <div>
            <label htmlFor="telegram">Telegram username (optional)</label>
            <input id="telegram" name="telegram" placeholder="@username" />
          </div>
          <button className="bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700">
            Save profile
          </button>
        </form>
      </div>
    </Container>
  );
}
