import { Link } from "react-router-dom";
import Container from "../layout/Container";
import Button from "../ui/Button";

const steps = [
  {
    step: "01",
    title: "Explore destinations",
    description:
      "Browse popular places across Nepal and filter by Adventure, Cultural, Nature, Wildlife, or Honeymoon.",
  },
  {
    step: "02",
    title: "Compare packages",
    description:
      "Review trip durations, regional highlights, and estimated starting prices in one place.",
  },
  {
    step: "03",
    title: "Plan & manage your trip",
    description:
      "Create your account, customize your profile, and organize your Nepal travel plans effortlessly.",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how"
      className="scroll-mt-16 border-t border-slate-100 bg-brand-50/50 py-16 sm:py-20"
    >
      <Container>
        <div className="text-center">
          <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">
            How Nepal Explorer works
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-slate-600">
            Simple trip planning designed for both domestic and international
            travellers.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {steps.map((item) => (
            <div
              key={item.step}
              className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs"
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-brand-600 text-sm font-bold text-white">
                {item.step}
              </span>
              <h3 className="mt-4 text-lg font-semibold text-slate-900">
                {item.title}
              </h3>
              <p className="mt-2 text-sm text-slate-600">{item.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 rounded-2xl bg-brand-700 px-6 py-10 text-center text-white sm:px-10">
          <h3 className="text-2xl font-bold sm:text-3xl">
            Ready to start your Nepal journey?
          </h3>
          <p className="mx-auto mt-2 max-w-xl text-sm text-brand-100 sm:text-base">
            Join Nepal Explorer today to browse all destinations, compare
            packages, and manage your travel profile.
          </p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <Button
              as={Link}
              to="/register"
              className="bg-white text-brand-700 hover:bg-brand-50"
            >
              Create free account
            </Button>
            <Button
              as={Link}
              to="/terms"
              variant="outline"
              className="border-white/50 text-white hover:bg-brand-600"
            >
              Read Terms &amp; Conditions
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
