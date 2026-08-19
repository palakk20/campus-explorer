export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[600px] flex items-center justify-center bg-cover bg-center"
      style={{
        backgroundImage: "url('/christ-campus.jpg')",
      }}
    >
      <div className="absolute inset-0 bg-black/55"></div>

      <div className="relative z-10 text-center text-white px-4 max-w-4xl">
        <p className="text-sm sm:text-base font-semibold tracking-[0.3em] uppercase mb-4 text-purple-200">
          🎓 CHRIST University • Bangalore
        </p>

        <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold mb-6">
          Welcome to CHRIST UNIVERSITY
        </h1>


        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <a
            href="#programmes"
            className="bg-white text-campus-700 px-7 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
          >
            Explore Programmes →
          </a>

          <a
            href="#directory"
            className="border border-white text-white px-7 py-3 rounded-lg font-semibold hover:bg-white hover:text-campus-700 transition"
          >
            Explore Students
          </a>
        </div>
      </div>
    </section>
  );
}