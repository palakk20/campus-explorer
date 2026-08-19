const gallery = [
  {
    title: "Bangalore Central Campus",
    description:
      "Explore the vibrant Central Campus of CHRIST University.",
    image:
      "https://images.unsplash.com/photo-1564981797816-1043664bf78d?auto=format&fit=crop&w=1200&q=80",
  },

  {
    title: "Academic Life",
    description:
      "A learning environment focused on academics, research and innovation.",
    image:
      "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1200&q=80",
  },

  {
    title: "Sports & Student Life",
    description:
      "Sports, activities and experiences beyond the classroom.",
    image:
      "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=1200&q=80",
  },

  {
    title: "Campus Events",
    description:
      "Events and activities that bring the CHRIST community together.",
    image:
      "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=80",
  },
];

export default function Gallery() {
  return (
    <section
      id="gallery"
      className="bg-gray-50 py-12 sm:py-16 px-4"
    >
      <div className="max-w-6xl mx-auto">

        <div className="text-center mb-10">

          <span className="inline-block text-xs font-semibold tracking-wide uppercase text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full">
            Campus Life
          </span>

          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mt-3">
            📸 Campus Gallery
          </h2>

          <p className="text-gray-500 mt-2">
            Explore academics, campus life, sports and events at CHRIST University.
          </p>

        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

          {gallery.map((item) => (
            <div
              key={item.title}
              className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
            >

              <img
                src={item.image}
                alt={item.title}
                className="w-full h-56 object-cover"
              />

              <div className="p-5">

                <h3 className="text-xl font-bold text-gray-900">
                  {item.title}
                </h3>

                <p className="text-gray-500 text-sm mt-2">
                  {item.description}
                </p>

              </div>

            </div>
          ))}

        </div>

        <div className="text-center mt-8">

          <a
            href="https://christuniversity.in/gallery/main-campus"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block text-indigo-600 font-semibold hover:text-indigo-800"
          >
            View Official CHRIST Gallery →
          </a>

        </div>

      </div>
    </section>
  );
}