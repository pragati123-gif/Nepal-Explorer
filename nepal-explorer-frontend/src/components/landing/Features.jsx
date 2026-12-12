import Container from "../layout/Container";
import FeatureCard from "./FeatureCard";

const features = [
  {
    title: "Popular destinations",
    description:
      "Explore Pokhara, Kathmandu, Mustang, Chitwan, Lumbini and the Everest Region.",
  },
  {
    title: "Travel packages",
    description:
      "Compare Adventure, Cultural, Nature and Wildlife options with starting prices.",
  },
  {
    title: "Search and filter",
    description:
      "Find destinations quickly by place name, province or travel category.",
  },
  {
    title: "Secure portal",
    description:
      "Hashed passwords and protected cookie sessions keep your travel account safe.",
  },
];

export default function Features() {
  return (
    <section id="features" className="scroll-mt-16 py-16 sm:py-20">
      <Container>
        <h2 className="text-center text-3xl font-bold text-slate-900 sm:text-4xl">
          Everything your Nepal trip needs
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-slate-600">
          One platform to discover destinations, check starting prices and plan
          your journey across Nepal.
        </p>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <FeatureCard
              key={feature.title}
              number={index + 1}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
