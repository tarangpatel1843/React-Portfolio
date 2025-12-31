import images from "../assets/0_g_9zyfXCcKTrvYtt.jpg"
import useFadeIn from "../hooks/useFadeIn";
const projects = [
    {
        title: "E-Commerce Web App",
        tech: "React, Node, MongoDB",
        desc: "Product listing, cart, authentication and checkout."
    },
    {
        title: "Login & Registration System",
        tech: "React, JWT, Node",
        desc: "Secure authentication with protected routes."
    },
    {
        title: "Todo Application",
        tech: "React, LocalStorage",
        desc: "CRUD operations with responsive UI."
    },
    {
        title: "Result Portal",
        tech: "React, REST API",
        desc: "Student result management system."
    },
    {
        title: "Winsurance Project",
        tech: "React , Next.js",
        desc: "Policy management and user dashboard."
    }
];
const Projects = () => {
    const ref = useFadeIn();

    return (
        <section id="projects" className="py-20 pt-5 bg-gray-50 dark:bg-slate-900">
            <div ref={ref} className="max-w-6xl mx-auto px-4 opacity-0 translate-y-6 transition-all duration-700">
                <h2 className="text-3xl font-bold mb-12 text-center text-black dark:text-white">My Projects</h2>

                <div className="grid sm:grid-cols-2 gap-6">
                    {projects.map((p, i) => (
                        <div
                            key={i}
                            className="relative rounded-xl overflow-hidden group "
                            style={{ backgroundImage: `url(${images})` }}
                        >
                            <div className="relative bg-black/70 p-6 h-full text-white">
                                <h3 className="text-lg font-semibold">{p.title}</h3>
                                <p className="text-sm text-gray-300">{p.tech}</p>
                                <p className="mt-3 text-sm">{p.desc}</p>

                                <div className="mt-4 flex gap-4">
                                    <button className="text-cyan-400 hover:underline">Live</button>
                                    <button className="text-cyan-400 hover:underline">GitHub</button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;