import { Container } from "@/components/Container";

export default function GuidelinesPage() {
  return (
    <Container className="py-12">
      <h1 className="text-2xl font-semibold text-slate-900">Community Guidelines</h1>
      <div className="mt-4 space-y-4 text-sm text-slate-600">
        <p>Our community is 18+ only. Respect, consent, and safety are non-negotiable.</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>No explicit or sexual content. Keep the platform respectful and safe.</li>
          <li>No harassment, hate speech, or intimidation.</li>
          <li>Report or block users if you feel uncomfortable.</li>
          <li>Do not share personal contact details until you feel safe.</li>
        </ul>
      </div>
    </Container>
  );
}
