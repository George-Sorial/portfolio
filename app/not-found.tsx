import { Button, Eyebrow } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="on-navy bg-navy-900 text-on-navy">
      <div className="container-page pt-20 pb-[112px]">
        <Eyebrow onNavy rule>
          404
        </Eyebrow>
        <h1 className="mt-6 font-serif text-[clamp(44px,6vw,80px)] leading-[1] tracking-[-0.025em]">
          Page not found
        </h1>
        <p className="mt-6 max-w-[560px] text-[16px] text-on-navy-muted">
          The page you were looking for has moved or never existed.
        </p>
        <div className="mt-10">
          <Button href="/" variant="solid">
            Back to home
          </Button>
        </div>
      </div>
    </section>
  );
}
