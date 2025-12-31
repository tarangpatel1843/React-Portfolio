import { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";

const Navbar = () => {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  return (
    <nav className="sticky top-0 z-50 backdrop-blur bg-white text-black dark:bg-slate-900/80 dark:text-white border-b border-[rgb(var(--border))]">
      <div className="max-w-6xl mx-auto flex justify-between items-center px-4 py-3">
        <h1 className="font-bold text-lg text-blue-500">
          WebApp.dev
        </h1>

        <div className="space-x-6 hidden md:block  ">
          <a className="hover:text-cyan-500 hover:font-bold" href="#about">About</a>
          <a className="hover:text-cyan-500 hover:font-bold" href="#skills">Skills</a>
          <a className="hover:text-cyan-500 hover:font-bold" href="#projects">Projects</a>
          <a className="hover:text-cyan-500 hover:font-bold" href="#contact">Contact</a>
        </div>

        <button
          onClick={() => setDark(!dark)}
          className="p-2 rounded hover:bg-slate-400 dark:hover:bg-slate-800 "
        >
          {dark ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
