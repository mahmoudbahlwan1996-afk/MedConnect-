import { ContactRequest, Profile } from "@/types/database";

const statusStyles: Record<ContactRequest["status"], string> = {
  pending: "bg-amber-50 text-amber-700 border-amber-200",
  accepted: "bg-emerald-50 text-emerald-700 border-emerald-200",
  rejected: "bg-rose-50 text-rose-700 border-rose-200"
};

type RequestListProps = {
  title: string;
  requests: (ContactRequest & { profile: Profile })[];
  showActions?: boolean;
};

export const RequestList = ({ title, requests, showActions = false }: RequestListProps) => {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
      <div className="mt-4 grid gap-4">
        {requests.length === 0 ? (
          <p className="text-sm text-slate-500">No requests yet.</p>
        ) : (
          requests.map((request) => (
            <div key={request.id} className="flex flex-col gap-2 rounded-lg border border-slate-200 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-slate-900">{request.profile.display_name}</p>
                  <p className="text-xs text-slate-500">
                    {request.profile.city}, {request.profile.state}
                  </p>
                </div>
                <span
                  className={`rounded-full border px-3 py-1 text-xs font-medium ${statusStyles[request.status]}`}
                >
                  {request.status}
                </span>
              </div>
              {showActions && request.status === "pending" ? (
                <div className="flex gap-2">
                  <button className="bg-emerald-600 px-3 py-2 text-xs font-semibold text-white hover:bg-emerald-700">
                    Accept
                  </button>
                  <button className="border border-rose-200 px-3 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-50">
                    Reject
                  </button>
                </div>
              ) : null}
            </div>
          ))
        )}
      </div>
    </section>
  );
};
