import { Filter } from "lucide-react";

type ProfileFiltersProps = {
  city?: string;
  state?: string;
  minAge?: string;
  maxAge?: string;
};

export const ProfileFilters = ({ city, state, minAge, maxAge }: ProfileFiltersProps) => {
  return (
    <form className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm" action="/profiles">
      <div className="flex items-center gap-2 text-sm font-semibold text-slate-700">
        <Filter className="h-4 w-4" />
        Filters
      </div>
      <div className="mt-4 grid gap-4 md:grid-cols-4">
        <div>
          <label htmlFor="city">City</label>
          <input id="city" name="city" placeholder="Berlin" defaultValue={city} />
        </div>
        <div>
          <label htmlFor="state">State</label>
          <input id="state" name="state" placeholder="Berlin" defaultValue={state} />
        </div>
        <div>
          <label htmlFor="minAge">Min age</label>
          <input id="minAge" name="minAge" type="number" min={18} defaultValue={minAge} />
        </div>
        <div>
          <label htmlFor="maxAge">Max age</label>
          <input id="maxAge" name="maxAge" type="number" min={18} defaultValue={maxAge} />
        </div>
      </div>
      <div className="mt-4 flex gap-2">
        <button className="bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700">
          Apply filters
        </button>
        <a
          href="/profiles"
          className="rounded-md border border-slate-200 px-4 py-2 text-sm text-slate-600 hover:border-brand-200"
        >
          Reset
        </a>
      </div>
    </form>
  );
};
