import { Container } from "@/components/Container";
import { Report } from "@/types/database";

const reports: Report[] = [
  {
    id: "rep_1",
    reporter_user_id: "user_1",
    reported_user_id: "user_2",
    reason: "Harassment",
    message: "Sent repeated unwanted messages.",
    created_at: new Date().toISOString(),
    status: "open"
  }
];

export default function AdminReportsPage() {
  return (
    <Container className="py-12">
      <h1 className="text-2xl font-semibold text-slate-900">Admin moderation</h1>
      <p className="mt-2 text-sm text-slate-600">
        Review reports and disable profiles that violate the community guidelines.
      </p>
      <div className="mt-6 grid gap-4">
        {reports.map((report) => (
          <div key={report.id} className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-sm font-semibold text-slate-900">Reason: {report.reason}</p>
                <p className="text-xs text-slate-500">Status: {report.status}</p>
              </div>
              <button className="rounded-md border border-rose-200 px-3 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-50">
                Disable profile
              </button>
            </div>
            {report.message ? <p className="mt-3 text-sm text-slate-600">{report.message}</p> : null}
          </div>
        ))}
      </div>
    </Container>
  );
}
