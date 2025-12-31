import images from "../assets/0_g_9zyfXCcKTrvYtt.jpg"
const About = () => {
    return (
        <section
            id="about"
            className="py-14  md:py-20 bg-white text-black
             dark:bg-slate-900 dark:text-white
             transition-colors duration-300"
        >
            <div className="max-w-6xl mx-auto px-4">

                <h2 className="text-2xl font-bold mb-8 text-center md:text-left">
                    About Me
                </h2>
                <div className="flex flex-col md:flex-row items-center gap-10">
                    <div className="md:w-2/3">
                        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                            I am a Computer Engineering graduate (2024) and a React & MERN
                            Stack Developer with hands-on experience in building full-stack
                            web applications using React.js, JavaScript (ES6+), Node.js,
                            Express.js, MongoDB, REST APIs, JWT authentication, and Tailwind CSS.
                        </p>
                    </div>
                    
                    <div className="md:w-1/3 flex justify-center">
                        <img
                            src={images}
                            alt="Profile"
                            className="w-56 h-56 md:w-64 md:h-64 object-cover rounded-2xl shadow-lg"
                        />
                    </div>

                </div>
            </div>
        </section>

    );
};

export default About;