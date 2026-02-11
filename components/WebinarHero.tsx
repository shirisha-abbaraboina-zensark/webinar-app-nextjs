import Link from "next/link";
import "../styles/page.css";

export default function WebinarHero() {
  return (
    // <section className="py-20 px-10 bg-blue-600 text-white text-center">
    //   <h1 className="text-4xl font-bold mb-4">Upcoming Webinars</h1>
    //   <p className="text-xl">Join our expert-led sessions</p>
    // </section>
    <div className="min-h-screen">
      {/* Banner Section with Image */}
      <section
        className="relative w-full  bg-cover bg-center webinar-hero-section"
      >
        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="text-center text-white px-4">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">
              {/* Welcome to the Webinar Platform */}
            </h1>
            <p className="text-xl md:text-2xl mb-8">
              {/* Explore our business webinars and events. */}
            </p>
            <Link
              href="/webinars"
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition duration-300"
            >
              {/* Go to Webinars */}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
