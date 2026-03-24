import { SignIn } from "@clerk/nextjs";
import { Container } from "@/components/Container";

export default function SignInPage() {
  return (
    <Container className="flex justify-center py-16">
      <SignIn routing="path" path="/sign-in" signUpUrl="/sign-up" />
    </Container>
  );
}
