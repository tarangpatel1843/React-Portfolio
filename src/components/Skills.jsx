

import { FaReact, FaNodeJs, FaDatabase,FaGithub  } from "react-icons/fa";
import { SiTailwindcss, SiNextdotjs, SiExpress,SiJavascript,SiTypescript } from "react-icons/si";
import useFadeIn from "../hooks/useFadeIn";


const skills = [
    { title: "React.Js", icon: <FaReact />, desc: "Hooks, SPA, performance" },
    { title: "Node.Js", icon: <FaNodeJs />, desc: "REST APIs, auth" },
    { title: "MongoDB", icon: <FaDatabase />, desc: "Schema, queries" },
    { title: "Tailwind CSS", icon: <SiTailwindcss />, desc: "Utility UI" },
    { title: "Next.js", icon: <SiNextdotjs />, desc: "SSR, routing" },
    { title: "Express.JS", icon: <SiExpress />, desc: "Scalable backend" },
    { title: "Javascript", icon: <SiJavascript />, desc: "ES6+, DOM manipulation,Web Programming" },
    { title: "Typescript", icon: <SiTypescript />, desc: "Static typing, interfaces" },
    { title: "Git,GitHub", icon: <FaGithub  />, desc: "Version control system" },
];

const Skills = () => {
    const ref = useFadeIn();

    return (
        <section id="skills" className="py-20 pt-5 bg-white/80 text-black dark:bg-black/40 text-white ">
            <div ref={ref} className="max-w-6xl mx-auto px-4 opacity-0 translate-y-6 transition-all duration-700">
                <h2 className="text-3xl font-bold mb-12 text-center text-black dark:text-white">Skills</h2>

                <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 text-black dark:text-white">
                    {skills.map((s, i) => (
                        <div
                            key={i}
                            className="p-6 rounded-xl bg-[rgb(var(--card))] border border-[rgb(var(--border))]
              hover:-translate-y-1 hover:shadow-lg transition"
                        >
                            <div className="text-3xl text-cyan-500 mb-4">
                                {s.icon}
                            </div>
                            <h3 className="font-semibold text-lg">{s.title}</h3>
                            <p className="text-sm text-[rgb(var(--muted))] mt-1">{s.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
