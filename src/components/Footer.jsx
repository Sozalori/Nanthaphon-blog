import { Globe, Code, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="flex flex-col items-center justify-between gap-4 px-6 py-10 bg-[#EFEEEA] md:flex-row md:px-32">
      <div className="flex items-center gap-4">
        <span className="text-gray-700">Get in touch</span>
        <div className="flex items-center gap-3 text-gray-800">
          <a href="#" aria-label="Website">
            <Globe size={24} />
          </a>
          <a href="#" aria-label="GitHub">
            <Code size={24} />
          </a>
          <a href="#" aria-label="Email">
            <Mail size={24} />
          </a>
        </div>
      </div>
      <a href="#" className="text-gray-900 underline">
        Home page
      </a>
    </footer>
  );
}