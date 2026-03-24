import { VerifyEmail } from "@clerk/nextjs";
import { Container } from "@/components/Container";

export default function VerifyEmailPage() {
  return (
    <Container className="flex justify-center py-16">
      <VerifyEmail routing="path" path="/verify-email" />
    </Container>
  );
}
