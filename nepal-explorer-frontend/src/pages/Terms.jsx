import { Link } from "react-router-dom";
import Container from "../components/layout/Container";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";

const sections = [
  {
    title: "1. Acceptance of Terms",
    body: "By accessing or using Nepal Explorer, you agree to comply with these Terms and Conditions. If you do not agree with any part of these terms, please discontinue using the platform.",
  },
  {
    title: "2. Travel Information & Estimated Pricing",
    body: "Destination guides, travel packages, durations, and starting prices displayed on Nepal Explorer are provided for trip planning and comparison. Final package availability, seasonal permits, and total costs are confirmed at the time of booking confirmation.",
  },
  {
    title: "3. User Accounts & Profile Content",
    body: "You are responsible for maintaining the confidentiality of your login credentials and for all activity under your account. Profile pictures uploaded to your account must be JPG, PNG, or WebP images under 2 MB and must not contain unlawful or infringing material.",
  },
  {
    title: "4. Booking Requests & Cancellations",
    body: "Submitting a travel request indicates your intent to plan a trip for the selected destination, travel date, and number of travellers. Changes or cancellations depend on the selected package schedule, local operator policies, and weather conditions in Nepal.",
  },
  {
    title: "5. Travel Safety & Permits",
    body: "High-altitude treks and wildlife excursions—such as the Everest Region, Mustang, and Chitwan National Park—require appropriate physical preparation, local permits, and adherence to guide instructions and Nepal Tourism Board guidelines.",
  },
  {
    title: "6. Platform Availability & Updates",
    body: "We may update destination listings, package details, or these Terms and Conditions as the platform evolves. Continued use of Nepal Explorer after updates constitutes acceptance of the revised terms.",
  },
];

export default function Terms() {
  return (
    <Container className="py-10 sm:py-14">
      <div className="mx-auto max-w-3xl">
        <p className="inline-block rounded-full bg-brand-100 px-3 py-1 text-xs font-semibold text-brand-700">
          Legal &amp; Guidelines
        </p>
        <h1 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">
          Terms and Conditions
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Last updated: November 2026 &mdash; Nepal Explorer Travel Booking
          Platform
        </p>

        <div className="mt-8 flex flex-col gap-4">
          {sections.map((section) => (
            <Card key={section.title}>
              <h2 className="text-lg font-semibold text-slate-900">
                {section.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {section.body}
              </p>
            </Card>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <Button as={Link} to="/" variant="outline">
            Back to Home
          </Button>
          <Button as={Link} to="/register">
            Create an Account
          </Button>
        </div>
      </div>
    </Container>
  );
}
