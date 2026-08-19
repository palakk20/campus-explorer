import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import StudentsCSR from "@/components/StudentsCSR";
import Gallery from "@/components/Gallery";
import VideoSection from "@/components/VideoSection";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";

const programmes = [
  {
    name: "Master of Computer Applications",
    short: "MCA",
    school: "School of Sciences",
  },
  {
    name: "Master of Science Data Science",
    short: "MSc Data Science",
    school: "School of Sciences",
  },
  {
    name: "Master of Science Computer Science and Applications",
    short: "MSc AI ML",
    school: "School of Sciences",
  },
];

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />

      <section
        id="programmes"
        className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16"
      >
        <div className="text-center mb-8">
          <span className="inline-block text-xs font-semibold tracking-wide uppercase text-campus-600 bg-campus-50 px-3 py-1 rounded-full">
            Server-Side Rendered
          </span>

          <h2 className="mt-3 text-2xl sm:text-3xl font-bold text-gray-900">
            Featured Programmes
          </h2>

          <p className="mt-2 text-gray-500 text-sm sm:text-base">
            Explore programmes offered at CHRIST University Bangalore Central Campus.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {programmes.map((programme) => (
            <div
              key={programme.short}
              className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md hover:-translate-y-1 transition-all duration-200"
            >
              <div className="w-12 h-12 rounded-full bg-campus-100 text-campus-700 flex items-center justify-center font-bold mb-4">
                🎓
              </div>

              <h3 className="font-semibold text-gray-900 text-lg">
                {programme.name}
              </h3>

              <p className="text-campus-600 font-medium mt-2">
                {programme.short}
              </p>

              <p className="text-sm text-gray-600 mt-2">
                🏫 {programme.school}
              </p>

              <p className="text-sm text-gray-600 mt-1">
                📍 Bangalore Central Campus
              </p>
            </div>
          ))}
        </div>
      </section>

      <StudentsCSR />

      <Gallery />

      <VideoSection />

      <ContactForm />

      <Footer />
    </main>
  );
}