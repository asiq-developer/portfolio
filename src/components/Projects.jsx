import React, { useState, useEffect } from "react";
import eatoolap1 from '../assets/eatoo_lap_1.png'
import eatoolap2 from '../assets/eatoo_lap_2.png'
import eatoolap3 from '../assets/eatoo_lap_3.png'
import eatoomob1 from '../assets/eatoo_mob_1.png'
import eatoomob2 from '../assets/eatoo_mob_2.png'
import eatoomob3 from '../assets/eatoo_mob_3.png'
import doclap1 from '../assets/doc_lap_1.png'
import doclap2 from '../assets/doc_lap_2.png'
import doclap3 from '../assets/doc_lap_3.png'
import doclap4 from '../assets/doc_lap_4.png'
import docmob1 from '../assets/doc_mob_1.png'
import docmob2 from '../assets/doc_mob_2.png'
import docmob3 from '../assets/doc_mob_3.png'
import docmob4 from '../assets/doc_mob_4.png'
import todolap1 from '../assets/todo_lap_1.png'
import todolap2 from '../assets/todo_lap_2.png'
import todomob1 from '../assets/todo_mob_1.png'
import todomob2 from '../assets/todo_mob_2.png'
import weatherlap1 from '../assets/weather_lap_1.png'
import weatherlap2 from '../assets/weather_lap_2.png'
import weathermob1 from '../assets/weather_mob_1.png'
import weathermob2 from '../assets/weather_mob_2.png'

/*
  Projects without an `images` block load from /public:
  public/projects/<slug>/laptop-1.png ... laptop-3.png, mobile-1.png ... mobile-3.png
*/

const projects = [
    {
        slug: "doctor-appointment",
        title: "Doctor Appointment Booking System",
        description:
            "Patients find doctors and book appointment slots, and doctors manage their schedule from a dashboard.",
        details:
        "A full-stack doctor appointment booking system where patients book appointments, doctors manage schedules and appointments, and administrators oversee doctors, users, and platform operations.",
        stack: ["MongoDB", "Express", "React", "Node.js", "Razorpay"],
        links: [
            { label: "👤 Patient Portal", href: "https://doctor-appointment-booking-1-zydg.onrender.com" },
            { label: "🩺 Doctor / Admin Portal", href: "https://doctor-appointment-booking-2-mv18.onrender.com" },
        ],
        github: "https://github.com/asiq-developer/Doctor_Appointment_Booking",
        images: {
            laptop: [doclap1, doclap2, doclap3, doclap4],
            mobile: [docmob1, docmob2, docmob3, docmob4],
        },
    },
    {
        slug: "food-ordering",
        title: "Food Ordering Web App",
        description:
            "Customers browse a menu, build a cart and place orders through a responsive storefront.",
        details:
        "Users can browse food by category, add items to their cart, place orders, and track their order history from their profile. Administrators can manage food items, categories, and customer orders through a dedicated dashboard.",
        stack: ["MongoDB", "Express", "React", "Node.js", "Stripe"],
          links: [
            { label: "🍔 Customer Site", href: "https://eatoo-food-order-appp.onrender.com" },
            { label: "🛠️ Admin Dashboard", href: "https://eatoo-admin1.onrender.com" },
        ],
        github: "https://github.com/asiq-developer/eatoo-food-order-app",
        images: {
            laptop: [eatoolap1, eatoolap2, eatoolap3],
            mobile: [eatoomob1, eatoomob2, eatoomob3],
        },
    },
    {
        slug: "Todo-List",
        title: "Todo-list",
        description: "A clean and responsive task management application.",
        details: "A responsive task management application where users can add, edit, mark, and delete tasks to stay organized and improve productivity.",
        stack: ["React", "TailwindCSS"],
        live: "https://todo-list-mock-api.onrender.com",
        github: "https://github.com/asiq-developer/Todo_list_mock_api",
        images: {
            laptop: [todolap1, todolap2],
            mobile: [todomob1, todomob2],
        },
    },
    {
        slug: "project-four",
        title: "Weather Web",
        description: "A modern weather application for checking current weather conditions.",
        details: "A responsive weather application powered by the OpenWeather API. Provides real-time weather conditions and forecasts through a clean, user-friendly interface.",
        stack: ["React", "TailwindCSS"],
        live: "https://weather-webs-3o77.onrender.com",
        github: "https://github.com/asiq-developer/weather_web",
       
        images: {
            laptop: [weatherlap1, weatherlap2],
            mobile: [weathermob1, weathermob2],
        },
    },
];

const shots = (project, type) => {
    if (project.images?.[type]?.length) return project.images[type];

    const count = project.counts?.[type] ?? 3;   // default 3 if not set
    return Array.from({ length: count }, (_, i) =>
        `/projects/${project.slug}/${type}-${i + 1}.png`
    );
};
const ProjectCard = ({ project, onOpen }) => {
    const [view, setView] = useState("laptop");
    const [index, setIndex] = useState(0);
    const [showDemo, setShowDemo] = useState(false);

    const images = shots(project, view);
    const current = images[index];
    const alt = `${project.title} ${view} screenshot ${index + 1}`;

    const switchView = (v) => {
        setView(v);
        setIndex(0);
    };

    return (
        <article className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center border-t border-slate-800 pt-14 sm:pt-20">      {/* Left: title, short description, stack, links */}
            <div className="lg:col-span-5 xl:col-span-3 text-center lg:text-left">
                <h3 className="text-2xl sm:text-3xl font-bold text-white">{project.title}</h3>
                <p className="mt-4 text-slate-400 leading-7 max-w-xl mx-auto lg:mx-0">
                    {project.description}
                </p>

                <ul className="mt-5 flex flex-wrap justify-center lg:justify-start gap-2">
                    {project.stack.map((t) => (
                        <li
                            key={t}
                            className="rounded-md bg-slate-900 px-3 py-1.5 text-xs sm:text-sm text-slate-300 ring-1 ring-slate-800"
                        >
                            {t}
                        </li>
                    ))}
                </ul>

            <div className="mt-7 flex flex-wrap justify-center lg:justify-start gap-3">
    {project.links?.length ? (
        <div className="relative">
            <button
                type="button"
                onClick={() => setShowDemo((v) => !v)}
                className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-500"
            >
                Live Demo
            </button>

            {showDemo && (
                <div className="absolute left-0 mt-2 w-56 rounded-lg bg-slate-800 p-2 shadow-lg border border-slate-700 z-10">
                    {project.links.map((l) => (
                        <a
                            key={l.href + l.label}
                            href={l.href}
                            target="_blank"
                            rel="noreferrer"
                            onClick={() => setShowDemo(false)}
                            className="block rounded px-3 py-2 text-slate-200 hover:bg-slate-700"
                        >
                            {l.label}
                        </a>
                    ))}
                </div>
            )}
        </div>
    ) : (
        <a
            href={project.live}
            target="_blank"
            rel="noreferrer"
            className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-500"
        >
            Live Demo
        </a>
    )}

    <a
        href={project.github}
        target="_blank"
        rel="noreferrer"
        className="rounded-lg border border-slate-600 px-5 py-2.5 text-sm font-semibold text-slate-200 transition hover:border-blue-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-300"
    >
        Source code
    </a>
</div>
            </div>

            {/* Middle: screenshots */}
            <div className="lg:col-span-7 xl:col-span-6 w-full min-w-0">
                <div className="flex justify-center">
                    <div className="inline-flex rounded-lg bg-slate-900 p-1 ring-1 ring-slate-800">
                        {["laptop", "mobile"].map((v) => (
                            <button
                                key={v}
                                type="button"
                                onClick={() => switchView(v)}
                                aria-pressed={view === v}
                                className={`rounded-md px-4 py-1.5 text-sm font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-300 ${view === v ? "bg-blue-600 text-white" : "text-slate-400 hover:text-white"
                                    }`}
                            >
                                {v === "laptop" ? "Laptop view" : "Mobile view"}
                            </button>
                        ))}
                    </div>
                </div>

                <button
                    type="button"
                    onClick={() => onOpen(images, index, view)}
                    aria-label="Enlarge screenshot"
                    className="mt-4 block w-full focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-300 rounded-xl"
                >
                    {view === "laptop" ? (
                        <div className="mx-auto w-full max-w-2xl">
                            <div className="rounded-t-xl border-[6px] border-slate-800 bg-slate-800 overflow-hidden">
                                <img src={current} alt={alt} className="block w-full h-auto bg-slate-900" loading="lazy" />
                            </div>
                            <div className="h-3 rounded-b-xl bg-slate-700 mx-[-1%]" />
                        </div>
                    ) : (
                        <div className="mx-auto w-44 sm:w-52">
                            <div className="rounded-[2rem] border-[6px] border-slate-800 bg-slate-800 overflow-hidden">
                                <img src={current} alt={alt} className="block w-full h-auto bg-slate-900" loading="lazy" />
                            </div>
                        </div>
                    )}
                </button>

                <div className="mt-4 flex justify-center gap-3">
                    {images.map((src, i) => (
                        <button
                            key={i}
                            type="button"
                            onClick={() => setIndex(i)}
                            aria-label={`Show ${view} screenshot ${i + 1}`}
                            aria-pressed={i === index}
                            className={`overflow-hidden rounded-md ring-2 transition focus:outline-none focus-visible:ring-blue-300 ${i === index ? "ring-blue-500" : "ring-slate-800 opacity-70 hover:opacity-100"
                                } ${view === "laptop" ? "w-20 sm:w-28" : "w-12 sm:w-16"}`}
                        >
                            <img
                                src={src}
                                alt=""
                                loading="lazy"
                                className={`w-full bg-slate-900 ${view === "laptop"
                                        ? "aspect-[16/10] object-contain"
                                        : "aspect-[9/19] object-cover object-top"
                                    }`}
                            />
                        </button>
                    ))}
                </div>
            </div>

            {/* Right: full-height details column (below the screenshots on smaller screens) */}
            {project.details && (
                <div className="lg:col-start-6 lg:col-span-7 xl:col-start-auto xl:col-span-3 text-center xl:text-left xl:border-l xl:border-slate-800 xl:pl-8">
                    <h4 className="sm:text-lg font-semibold text-white">About this project</h4>
                    <p className="mt-3 text-slate-400 leading-7">{project.details}</p>
                </div>
            )}
        </article>
    );
};

const Lightbox = ({ state, onClose, onChange }) => {
    useEffect(() => {
        if (!state) return;
        const onKey = (e) => {
            if (e.key === "Escape") onClose();
            if (e.key === "ArrowRight") onChange(1);
            if (e.key === "ArrowLeft") onChange(-1);
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [state, onClose, onChange]); 

    
    if (!state) return null;
    const { images, index, view } = state;

    return (
        <div
            role="dialog"
            aria-modal="true"
            aria-label="Screenshot viewer"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
            onClick={onClose}
        >
            <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="absolute top-4 right-4 rounded-full bg-slate-800 px-4 py-2 text-white hover:bg-slate-700"
            >
                Close
            </button>

            <button
                type="button"
                onClick={(e) => {
                    e.stopPropagation();
                    onChange(-1);
                }}
                aria-label="Previous screenshot"
                className="absolute left-2 sm:left-6 rounded-full bg-slate-800 px-4 py-3 text-white hover:bg-slate-700"
            >
                ‹
            </button>

            <img
                src={images[index]}
                alt={`${view} screenshot ${index + 1} of ${images.length}`}
                onClick={(e) => e.stopPropagation()}
                className={`max-h-[85vh] rounded-lg object-contain ${view === "laptop" ? "max-w-[90vw] sm:max-w-4xl" : "max-w-[70vw] sm:max-w-sm"
                    }`}
            />

            <button
                type="button"
                onClick={(e) => {
                    e.stopPropagation();
                    onChange(1);
                }}
                aria-label="Next screenshot"
                className="absolute right-2 sm:right-6 rounded-full bg-slate-800 px-4 py-3 text-white hover:bg-slate-700"
            >
                ›
            </button>
        </div>
    );
};


const Projects = () => {
    const [lightbox, setLightbox] = useState(null);

  

    const open = (images, index, view) => setLightbox({ images, index, view });
   const change = (dir) =>
    setLightbox((s) =>
        s ? { ...s, index: (s.index + dir + s.images.length) % s.images.length } : s
    );

    return (
        <section id="projects" className=" bg-page py-20 sm:py-28 ">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <p className="mb-4 font-mono text-xs uppercase tracking-[0.25em] text-accent">
            My Works
          </p>
                <div className="text-center lg:text-left max-w-2xl mx-auto lg:mx-0">
                    <h2 className="font-serif text-5xl font-semibold leading-none tracking-tight text-ink sm:text-6xl md:text-7xl">
                        Projects<span className="italic text-brand">.</span>
                    </h2>
                    <p className="mt-4 text-slate-400 leading-7">
                        Four full-stack apps, each shown on laptop and on mobile.
                    </p>
                </div>

                <div className="mt-10 sm:mt-14 space-y-14 sm:space-y-20">
                    {projects.map((p) => (
                        <ProjectCard key={p.slug} project={p} onOpen={open} />
                    ))}
                </div>
            </div>

            <Lightbox state={lightbox} onClose={() => setLightbox(null)} onChange={change} />
        </section>
    );
};

export default Projects;
