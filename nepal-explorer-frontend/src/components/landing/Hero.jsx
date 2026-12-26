import { Link } from "react-router-dom";
import Container from "../layout/Container";
import Button from "../ui/Button";
import { CompassIcon } from "../ui/Icons";

export default function Hero() {
  return (
    <section id="top" className="bg-linear-to-b from-brand-50 to-white">
      <Container className="py-12 sm:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div className="text-center lg:text-left">
            <p className="inline-flex items-center gap-1.5 rounded-full bg-brand-100 px-3 py-1 text-sm font-semibold text-brand-700">
              <CompassIcon className="h-4 w-4" />
              <span>Nepal Travel Booking Website</span>
            </p>
            <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
              Discover the Beauty of Nepal
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-lg text-slate-600 lg:mx-0">
              Explore breathtaking destinations across Pokhara, Kathmandu,
              Mustang, Chitwan, Lumbini and the Everest Region from one simple
              travel portal.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start">
              <Button as={Link} to="/register" className="sm:min-w-44">
                Get started
              </Button>
              <Button as="a" href="#packages" variant="outline">
                Explore packages
              </Button>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-900 shadow-lg">
            <img
              src="/images/hero-nepal.svg"
              alt="Snow-capped Himalayan peaks of Nepal"
              className="h-64 w-full object-cover sm:h-80"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
