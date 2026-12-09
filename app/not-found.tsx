import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="bg-white py-24 sm:py-32">
      <Container>
        <div className="mx-auto max-w-xl text-center">
          <p className="font-mono text-sm font-semibold uppercase tracking-widest text-[#ed4716]">
            404 — Page Not Found
          </p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-[#161616] sm:text-4xl">
            We Could Not Find That Page
          </h1>
          <p className="mt-4 text-base text-[#525252]">
            The page you requested may have moved or the link may be outdated.
            Use the links below to continue exploring Sevens Solutions.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3.5">
            <Button href="/" variant="primary" size="md">
              Back to Home
            </Button>
            <Button href="/contact" variant="outline-dark" size="md">
              Contact Us
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
