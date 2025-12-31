import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="py-20 bg-white/80 dark:bg-black/40 text-black dark:text-white">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <motion.h1
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-4xl md:text-6xl font-extrabold
          bg-linear-to-r from-cyan-400 via-blue-500 to-purple-500
          bg-clip-text text-transparent"
        >
          React & MERN Stack Developer
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-6 max-w-2xl mx-auto text-gray-600 dark:text-gray-400"
        >
          Hi, I'm{" "}
          <span className="text-cyan-500 font-semibold">Tarang Patel</span>,
          Frontend & MERN Stack Developer specializing in React and modern web
          technologies. I build responsive UIs and scalable full-stack apps.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-8 flex justify-center gap-4"
        >
          <a
            href="#projects"
            className="px-6 py-2 bg-cyan-500 text-white rounded
            hover:bg-cyan-600 transition hover:-translate-y-1
            hover:shadow-lg hover:shadow-cyan-500/50"
          >
            Projects
          </a>

          <a
            href="/Tarangpatelcv.pdf"
            download
            className="px-6 py-2 border border-cyan-500 text-cyan-600 rounded
            hover:bg-cyan-50 dark:hover:bg-slate-800
            transition hover:-translate-y-1"
          >
            Resume
          </a>
        </motion.div>

      </div>
    </section>
  );
}
