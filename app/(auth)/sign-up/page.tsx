import { SignUp } from "@clerk/nextjs";
import { Container } from "@/components/Container";

export default function SignUpPage() {
  return (
    <Container className="flex justify-center py-16">
      <SignUp routing="path" path="/sign-up" signInUrl="/sign-in" />
    </Container>
  );
}
