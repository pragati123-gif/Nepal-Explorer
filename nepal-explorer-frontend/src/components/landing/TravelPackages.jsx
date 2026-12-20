import { Link } from "react-router-dom";
import Container from "../layout/Container";
import Card from "../ui/Card";
import Button from "../ui/Button";

const packages = [
  {
    title: "Everest Base Camp Trek",
    category: "Adventure",
    duration: "14 Days",
    location: "Everest Region",
    price: "$1,200",
    description:
      "Experience the iconic Himalayan trek to the base of the world's highest peak.",
  },
  {
    title: "Pokhara Getaway",
    category: "Nature",
    duration: "3 Days",
    location: "Pokhara",
    price: "$150",
    description:
      "Relax by Phewa Lake, enjoy sunrise from Sarangkot, and explore scenic caves.",
  },
  {
    title: "Kathmandu Heritage Tour",
    category: "Cultural",
    duration: "4 Days",
    location: "Kathmandu",
    price: "$200",
    description:
      "Discover ancient stupas, royal squares, and living cultural traditions.",
  },
  {
    title: "Chitwan Jungle Safari",
    category: "Wildlife",
    duration: "3 Days",
    location: "Chitwan",
    price: "$180",
    description:
      "Spot one-horned rhinos, exotic birds, and explore lush Terai forests.",
  },
];

export default function TravelPackages() {
  return (
    <section id="packages" className="scroll-mt-16 py-16 sm:py-20">
      <Container>
        <div className="text-center">
          <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">
            Handpicked Travel Packages
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-slate-600">
            Compare curated itineraries with estimated costs before submitting
            your travel request.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {packages.map((pkg) => (
            <Card key={pkg.title} className="flex flex-col justify-between">
              <div>
                <span className="inline-block rounded-full bg-brand-100 px-2.5 py-0.5 text-xs font-semibold text-brand-700">
                  {pkg.category}
                </span>
                <h3 className="mt-3 text-lg font-semibold text-slate-900">
                  {pkg.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600">{pkg.description}</p>
                <div className="mt-4 flex items-center justify-between text-xs text-slate-500">
                  <span>{pkg.duration}</span>
                  <span>{pkg.location}</span>
                </div>
              </div>
              <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3">
                <span className="font-bold text-slate-900">
                  From {pkg.price}
                </span>
                <Button as={Link} to="/register" className="px-3 py-1.5 text-sm">
                  Book now
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
