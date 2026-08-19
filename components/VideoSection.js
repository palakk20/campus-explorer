export default function VideoSection() {
  return (
    <section
      id="video"
      className="bg-gray-900 py-12 sm:py-16 px-4"
    >
      <div className="max-w-5xl mx-auto text-center">

        <span className="inline-block text-xs font-semibold tracking-wide uppercase text-indigo-300 bg-indigo-950 px-3 py-1 rounded-full">
          Campus Experience
        </span>

        <h2 className="text-2xl sm:text-3xl font-bold text-white mt-3">
          🎥 Explore CHRIST University
        </h2>

        <p className="text-gray-400 mt-2 mb-8">
          Take a virtual look at the campus and university experience.
        </p>

        <div className="bg-white rounded-2xl overflow-hidden shadow-xl">

          <img
            src="https://img.youtube.com/vi/7it6mluwCaU/maxresdefault.jpg"
            alt="CHRIST University Campus Video"
            className="w-full aspect-video object-cover"
          />

          <div className="p-6">
            <h3 className="text-xl font-bold text-gray-900">
              CHRIST University Campus Experience
            </h3>

            <p className="text-gray-500 mt-2 mb-5">
              Discover the university campus, student life and learning environment.
            </p>

            <a
              href="https://www.youtube.com/watch?v=7it6mluwCaU"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-6 py-3 rounded-lg transition"
            >
              ▶ Watch Campus Video
            </a>
          </div>

        </div>

      </div>
    </section>
  );
}