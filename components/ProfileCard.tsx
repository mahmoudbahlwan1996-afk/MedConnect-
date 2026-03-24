import { Profile } from "@/types/database";
import { MapPin, ShieldCheck } from "lucide-react";

const badgeStyle =
  "rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700";

type ProfileCardProps = {
  profile: Profile;
};

export const ProfileCard = ({ profile }: ProfileCardProps) => {
  return (
    <article className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">{profile.display_name}</h3>
          <div className="mt-2 flex flex-wrap gap-2 text-sm text-slate-600">
            <span className={badgeStyle}>{profile.age}+ years</span>
            <span className={badgeStyle}>{profile.intentions}</span>
            {profile.gender ? <span className={badgeStyle}>{profile.gender}</span> : null}
          </div>
        </div>
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <ShieldCheck className="h-4 w-4 text-brand-600" />
          Verified profile
        </div>
      </div>
      <p className="mt-4 text-sm text-slate-600">{profile.bio}</p>
      <div className="mt-4 flex items-center gap-2 text-sm text-slate-500">
        <MapPin className="h-4 w-4 text-brand-600" />
        {profile.city}, {profile.state}
      </div>
    </article>
  );
};
