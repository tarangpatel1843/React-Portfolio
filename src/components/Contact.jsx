import { FaLinkedin, FaInstagram, FaXTwitter } from "react-icons/fa6";
import { MdEmail, MdLocationOn ,MdPhone} from "react-icons/md";

const Contact = () => {
  return (
    <section
      id="contact"
      className="py-14 md:py-20 bg-white/80 dark:bg-black/40
             text-black dark:text-white transition-colors duration-300"
    >
      <div className="max-w-6xl mx-auto px-4">

        <h2 className="text-3xl font-bold mb-4 text-center">
          Contact Me
        </h2>

        <div className="grid md:grid-cols-2 gap-10 mt-10">

          <div className="space-y-6">
            <p className="text-gray-600 dark:text-gray-400 max-w-xl">
              Feel free to reach out for collaborations, freelance work,
              or just to say hello. I’m always open to discussing new opportunities.
            </p>
            <div className="flex items-center gap-4">
              <MdEmail className="text-cyan-500 text-2xl" />
              <span className="text-gray-700 dark:text-gray-300">
                tarangpatel1843@gmail.com
              </span>
            </div>
            <div className="flex items-center gap-4">
              <MdPhone className="text-cyan-500 text-2xl" />
              <span className="text-gray-700 dark:text-gray-300">
                74338 22899
              </span>
            </div>

            <div className="flex items-center gap-4">
              <MdLocationOn className="text-cyan-500 text-2xl" />
              <span className="text-gray-700 dark:text-gray-300">
                Bilimora, Navsari, Gujarat
              </span>
            </div>

            <div className="flex gap-5 pt-4">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="text-2xl text-gray-600 dark:text-gray-400
                       hover:text-cyan-500 transition"
              >
                <FaLinkedin />
              </a>

              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="text-2xl text-gray-600 dark:text-gray-400
                       hover:text-pink-500 transition"
              >
                <FaInstagram />
              </a>

              <a
                href="https://x.com"
                target="_blank"
                rel="noreferrer"
                className="text-2xl text-gray-600 dark:text-gray-400
                       hover:text-black dark:hover:text-white transition"
              >
                <FaXTwitter />
              </a>
            </div>
          </div>
          <div className="bg-cyan-50 dark:bg-slate-900 p-6 md:p-8 rounded-xl  shadow-md">
            <form className="space-y-4">
              <input
                type="text"
                placeholder="Enter Your Name"
                required
                className="w-full px-4 py-2 rounded bg-white dark:bg-black
                       border border-gray-300 dark:border-slate-700
                       focus:outline-none focus:ring-2 focus:ring-cyan-500"
              />

              <input
                type="email"
                placeholder="Enter Your Email"
                required
                className="w-full px-4 py-2 rounded bg-white dark:bg-black
                       border border-gray-300 dark:border-slate-700
                       focus:outline-none focus:ring-2 focus:ring-cyan-500"
              />

              <input
                type="tel"
                placeholder="Phone Number"
                className="w-full px-4 py-2 rounded bg-white dark:bg-black
                       border border-gray-300 dark:border-slate-700
                       focus:outline-none focus:ring-2 focus:ring-cyan-500"
              />

              <textarea
                rows="4"
                placeholder="Enter Your Message"
                required
                className="w-full px-4 py-2 rounded bg-white dark:bg-black
                       border border-gray-300 dark:border-slate-700
                       focus:outline-none focus:ring-2 focus:ring-cyan-500"
              ></textarea>

              <button
                type="submit"
                className="w-full px-6 py-2 bg-cyan-500 text-white rounded
                       hover:bg-cyan-600 transition
                       hover:-translate-y-1 hover:shadow-lg
                       hover:shadow-cyan-500/50"
              >
                Send Message
              </button>

            </form>
          </div>

        </div>
      </div>
    </section>


  );
};

export default Contact;
