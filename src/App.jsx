function NavBar() {
  return (
    <nav className="flex items-center justify-between px-6 py-4 bg-black/60 backdrop-blur-md border-b border-white/10 md:px-32">
      <a href="#" className="text-2xl font-semibold text-white">
        Personal Blog
      </a>
      <div className="flex items-center gap-2">
        <button className="px-5 py-2 text-sm text-white border border-white/50 rounded-full hover:bg-white/10">
          Log in
        </button>
        <button className="px-5 py-2 text-sm text-gray-900 bg-white rounded-full hover:bg-gray-200">
          Sign up
        </button>
      </div>
    </nav>
  );
}
function HeroSection() {
  return (
    <section className="flex flex-col gap-10 px-6 py-10 md:flex-row md:items-center md:gap-12 md:px-32 md:py-16">
      <div className="md:flex-1 md:text-right">
        <h1 className="text-4xl font-semibold leading-tight text-gray-900 md:text-6xl">
          ทำยังไงให้สนุก
          <br />
          หยิบความสนุกมาจากโลก
        </h1>
        <p className="mt-6 text-gray-500">
          Discover a World of Knowledge at Your Fingertips. Your Daily Dose of
          Inspiration and Information.
        </p>
      </div>

      <img
        src="xgfy0xnvyemkklcqodkg.jpg"
        alt="Author portrait"
        className="object-cover w-full h-96 rounded-2xl md:h-125 md:w-80"
      />

      <div className="md:flex-1">
        <p className="text-sm text-gray-500">-Author</p>
        <h2 className="mt-1 text-2xl font-semibold text-gray-900">
          นันทพล ตังวรกุล
        </h2>
        <p className="mt-4 text-gray-500">
          I am a pet enthusiast and freelance writer who specializes in animal
          behavior and care. With a deep love for cats, I enjoy sharing insights
          on feline companionship and wellness.
        </p>
        <p className="mt-4 text-gray-500">
          When I'm not writing, I spend time volunteering at my local animal
          shelter, helping cats find loving homes.
        </p>
      </div>
    </section>
  );
}

function App() {
  return (
    <div className="min-h-screen bg-marble">
      <NavBar />
      <HeroSection />
    </div>
  );
}

export default App;