export function NavBar() {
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