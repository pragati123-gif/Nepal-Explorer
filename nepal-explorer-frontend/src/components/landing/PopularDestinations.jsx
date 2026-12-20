import { Link } from "react-router-dom";
import Container from "../layout/Container";
import Card from "../ui/Card";
import Button from "../ui/Button";

const destinations = [
  {
    name: "Pokhara",
    region: "Gandaki Province",
    category: "Nature",
    price: 50,
    description:
      "Serene Phewa Lake, Annapurna mountain views, paragliding, and lakeside cafes.",
  },
  {
    name: "Kathmandu",
    region: "Bagmati Province",
    category: "Cultural",
    price: 45,
    description:
      "UNESCO World Heritage temples, Durbar Squares, and vibrant historic bazaars.",
  },
  {
    name: "Mustang",
    region: "Gandaki Province",
    category: "Adventure",
    price: 70,
    description:
      "Dramatic trans-Himalayan landscapes, ancient monasteries, and desert canyons.",
  },
  {
    name: "Chitwan",
    region: "Bagmati Province",
    category: "Wildlife",
    price: 60,
    description:
      "Jungle safaris, canoe rides, and rich wildlife in Chitwan National Park.",
  },
  {
    name: "Lumbini",
    region: "Lumbini Province",
    category: "Cultural",
    price: 40,
    description:
      "Peaceful monastic zone and the sacred birthplace of Lord Buddha.",
  },
  {
    name: "Everest Region",
    region: "Koshi Province",
    category: "Adventure",
    price: 80,
    description:
      "Iconic Sherpa villages, suspension bridges, and breathtaking Himalayan peaks.",
  },
];

export default function PopularDestinations() {
  return (
    <section
      id="destinations"
      className="scroll-mt-16 border-t border-slate-100 bg-slate-50 py-16 sm:py-20"
    >
      <Container>
        <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
          <div>
            <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">
              Popular Destinations
            </h2>
            <p className="mt-2 max-w-2xl text-slate-600">
              Explore the most visited places across Nepal with transparent
              starting prices.
            </p>
          </div>
          <Button as={Link} to="/destinations" variant="outline">
            Explore all destinations
          </Button>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {destinations.map((place) => (
            <Card key={place.name} className="flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-lg font-semibold text-slate-900">
                    {place.name}
                  </h3>
                  <span className="rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-semibold text-brand-700">
                    {place.category}
                  </span>
                </div>
                <p className="mt-1 text-xs font-medium text-slate-500">
                  {place.region}
                </p>
                <p className="mt-3 text-sm text-slate-600">
                  {place.description}
                </p>
              </div>
              <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3">
                <span className="font-semibold text-brand-700">
                  From ${place.price}
                </span>
                <Link
                  to="/register"
                  className="text-sm font-semibold text-brand-600 hover:text-brand-700 hover:underline"
                >
                  Plan trip &rarr;
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
