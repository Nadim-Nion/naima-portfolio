import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import "./style.css";
import { education, jobs, nav, papers, photos } from "./data";
const img = (name: string) => `${import.meta.env.BASE_URL}images/${name}`;

// const nav = [
//   ["home", "Home"],
//   ["education", "Education"],
//   ["experience", "Experience"],
//   ["achievement", "Achievement"],
// ];
// const education = [
//   [
//     "2024",
//     "Master’s in Economics",
//     "Hiroshima University, Japan",
//     "International academic training",
//   ],
//   [
//     "2013",
//     "MS in Agricultural Extension & Rural Development",
//     "Bangabandhu Sheikh Mujibur Rahman Agricultural University",
//     "CGPA 3.70 / 4.00",
//   ],
//   [
//     "2010",
//     "BS in Agriculture",
//     "Bangabandhu Sheikh Mujibur Rahman Agricultural University",
//     "CGPA 3.56 / 4.00",
//   ],
// ];
// const jobs = [
//   {
//     date: "Nov 2024 – Present",
//     title: "Upazila Agriculture Officer",
//     place: "Nandail, Mymensingh · Ministry of Agriculture",
//     desc: "Lead local agricultural development, farmer training, technology adoption, input coordination and climate-responsive extension services.",
//   },
//   {
//     date: "Feb 2019 – Jun 2022",
//     title: "Senior Assistant Director (Agri. Eco.)",
//     place: "National Agriculture Training Academy (NATA)",
//     desc: "Assess training needs and develop training manuals for officers across agriculture-related departments.",
//   },
//   {
//     date: "Mar 2016 – Feb 2019",
//     title: "Instructor",
//     place: "Agricultural Training Institute, Shemultoli, Gazipur",
//     desc: "Teach theoretical and practical agriculture diploma courses, prepare assessments and evaluate student performance.",
//   },
//   {
//     date: "Oct 2013 – Mar 2016",
//     title: "Agriculture Extension Officer",
//     place: "Upazila Agriculture Office, Ishwargonj, Mymensingh",
//     desc: "Deliver localized agricultural advisory services and support farmers in adopting sustainable production practices.",
//   },
// ];
// const photos = [
//   {
//     file: "polynet.jpg",
//     title: "Protected cultivation",
//     desc: "Monitoring a poly net house for commercial seedling production.",
//     type: "Technology",
//   },
//   {
//     file: "field-1.jpg",
//     title: "Climate-smart agriculture",
//     desc: "Field-level technology transfer through a climate-smart project.",
//     type: "Technology",
//   },
//   {
//     file: "field-5.jpg",
//     title: "Farmers’ field school",
//     desc: "Practical training and farmer capacity building.",
//     type: "Training",
//   },
//   {
//     file: "field-7.jpg",
//     title: "Women farmers & nutrition",
//     desc: "Nutrition training for women farmers.",
//     type: "Training",
//   },
//   {
//     file: "field-13.jpg",
//     title: "Good Agricultural Practices",
//     desc: "Field monitoring under the Bangladesh GAP initiative.",
//     type: "Technology",
//   },
//   {
//     file: "field-18.jpg",
//     title: "Fruit fair 2026",
//     desc: "Promoting sustainable agricultural technologies at local fairs.",
//     type: "Community",
//   },
//   {
//     file: "field-19.jpg",
//     title: "Student internship",
//     desc: "Venue coordination for Bangladesh Agricultural University students.",
//     type: "Training",
//   },
//   {
//     file: "field-20.jpg",
//     title: "Agricultural incentives",
//     desc: "Distribution of seeds and other agricultural inputs to farmers.",
//     type: "Community",
//   },
// ];
// const papers = [
//   {
//     year: "2024",
//     title:
//       "Urban greening in Dhaka: Assessing rooftop agriculture suitability using GIS and MCDM techniques",
//     journal: "Journal of Environmental Management · Volume 368 · 122146",
//     doi: "10.1016/j.jenvman.2024.122146",
//   },
//   {
//     year: "2014",
//     title:
//       "Women’s participation in rice mills in Sherpur sadar upazila of Bangladesh",
//     journal:
//       "International Journal of Agricultural Research, Innovation and Technology · 4(1), 36–39",
//     doi: "10.3329/ijarit.v4i1.21089",
//   },
// ];

function Heading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="mb-10 max-w-2xl">
      <p className="kicker">{eyebrow}</p>
      <h2 className="font-display text-4xl md:text-5xl text-forest mt-3 tracking-tight">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-stone-600 leading-relaxed">{description}</p>
      )}
    </div>
  );
}
function App() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState<(typeof photos)[number] | null>(
    null,
  );
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY + 150;
      let current = "home";
      for (const [id] of nav) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= y) current = id;
      }
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 5
      )
        current = "achievement";
      setActive(current);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    if (!selected) return;
    const close = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    document.addEventListener("keydown", close);
    const old = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", close);
      document.body.style.overflow = old;
    };
  }, [selected]);
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only">
        Skip to content
      </a>
      <header className="sticky top-0 z-40 bg-cream/95 backdrop-blur border-b border-forest/10">
        <div className="wrap h-[76px] flex items-center justify-between">
          <a
            href="#home"
            className="flex items-center gap-3"
            onClick={() => setOpen(false)}
          >
            <span className="w-10 h-10 rounded-full bg-forest text-cream grid place-items-center font-display text-lg">
              NS
            </span>
            <span className="font-semibold text-forest">
              Naima Sultana
              <span className="block text-[10px] tracking-[.16em] uppercase text-moss">
                Agriculture & research
              </span>
            </span>
          </a>
          <nav
            aria-label="Main navigation"
            className="hidden md:flex items-center gap-8"
          >
            {nav.map(([id, label]) => (
              <a
                key={id}
                href={`#${id}`}
                aria-current={active === id ? "location" : undefined}
                className={`navlink ${active === id ? "active" : ""}`}
              >
                {label}
              </a>
            ))}
          </nav>
          <a href="#contact" className="hidden md:inline-flex button-outline">
            Get in touch ↗
          </a>
          <button
            className="md:hidden p-2 text-forest text-2xl"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? "×" : "☰"}
          </button>
        </div>
        {open && (
          <nav
            aria-label="Mobile navigation"
            className="md:hidden wrap pb-5 flex flex-col gap-4"
          >
            {nav.map(([id, label]) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={() => setOpen(false)}
                className="navlink"
              >
                {label}
              </a>
            ))}
            <a href="#contact" onClick={() => setOpen(false)}>
              Get in touch
            </a>
          </nav>
        )}
      </header>
      <main id="main">
        <section id="home" className="relative bg-cream overflow-hidden">
          <div className="wrap grid md:grid-cols-[1.12fr_.88fr] gap-12 items-center py-16 md:py-24">
            <div>
              <p className="kicker flex items-center gap-3">
                <span className="h-px w-8 bg-moss" /> Agricultural extension ·
                Bangladesh
              </p>
              <h1 className="font-display text-[clamp(3.5rem,8vw,7rem)] leading-[.95] tracking-[-.05em] text-forest mt-6">
                Naima
                <br />
                Sultana<span className="text-gold">.</span>
              </h1>
              <p lang="bn" className="mt-4 text-moss text-xl">
                নাঈমা সুলতানা
              </p>
              <p className="text-xl font-medium text-forest mt-7">
                Senior Instructor
              </p>
              <p className="mt-2 text-stone-600">
                Agriculture Training Institute <br />
                Shimultoli, Gazipur
              </p>
              <p className="mt-6 text-lg leading-relaxed text-stone-600 max-w-xl">
                Connecting agricultural research, public service and practical
                field experience to support sustainable farming and rural
                development.
              </p>
              <div className="flex flex-wrap gap-3 mt-8">
                <a className="button-primary" href="#experience">
                  Explore my work <span>↓</span>
                </a>
                <a className="button-outline" href="#achievement">
                  View publications ↗
                </a>
              </div>
            </div>
            <div className="relative max-w-lg mx-auto w-full">
              <div className="absolute inset-0 bg-gold/20 rounded-t-[46%] translate-x-3 translate-y-3" />
              <div className="relative rounded-t-[46%] overflow-hidden bg-forest aspect-[4/4.7]">
                <img
                  src={img("naima-dp.jpeg")}
                  alt="Naima Sultana, CV portrait"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest/[.85] via-transparent" />
                <div className="absolute bottom-6 left-6 right-6 flex items-center gap-4 text-white">
                  <img
                    src={img("naima-dp.jpeg")}
                    alt="Naima Sultana, CV portrait"
                    className="w-20 h-20 rounded-full object-cover border-2 border-white"
                  />
                  <div>
                    <p className="font-display text-xl">
                      Rooted in agriculture.
                    </p>
                    <p className="text-sm text-white/[.85]">
                      Focused on sustainable development.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-forest text-cream">
            <div className="wrap grid grid-cols-3 divide-x divide-white/20 py-7 text-center">
              {[
                ["2013", "Public service since"],
                ["3", "University degrees"],
                ["2", "Refereed publications"],
              ].map(([n, l]) => (
                <div key={l} className="px-2">
                  <p className="font-display text-3xl md:text-4xl text-gold">
                    {n}
                  </p>
                  <p className="text-xs md:text-sm mt-2 text-cream/[.85]">
                    {l}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
        
        {/* Education */}
        <section id="education" className="wrap section">
          <Heading
            eyebrow="01 / Academic background"
            title="Learning across disciplines."
            description="A foundation in agricultural science, rural development and economics, connecting field practice with research and policy."
          />
          <div className="grid md:grid-cols-3 gap-5">
            {education.map(([year, title, school, detail]) => (
              <article key={year} className="panel flex flex-col">
                <p className="font-display text-4xl text-moss">{year}</p>
                <h3 className="mt-5 font-semibold text-xl text-forest">
                  {title}
                </h3>
                <p className="mt-3 text-stone-600 text-sm leading-relaxed flex-1">
                  {school}
                </p>
                <p className="mt-6 pt-4 border-t border-stone-200 text-sm font-medium text-moss">
                  {detail}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Professional Experience */}
        <section id="experience" className="section bg-[#edf1e9]">
          <div className="wrap">
            <Heading
              eyebrow="02 / Professional journey"
              title="From research to the field."
              description="Public agricultural service, extension education and practical support for farming communities."
            />
            <div className="grid lg:grid-cols-[1fr_.85fr] gap-12">
              <div className="border-l border-moss/40 ml-2">
                {jobs.map((j, i) => (
                  <article
                    key={j.title}
                    className="relative pl-7 pb-8 last:pb-0"
                  >
                    <span
                      className={`absolute -left-[6px] top-2 w-3 h-3 rounded-full ${i === 0 ? "bg-forest" : "bg-gold"}`}
                    />
                    <p className="text-xs font-bold uppercase tracking-wider text-moss">
                      {j.date}
                    </p>
                    <h3 className="text-xl font-semibold text-forest mt-2">
                      {j.title}
                    </h3>
                    <p className="text-sm text-moss mt-1">{j.place}</p>
                    <p className="text-stone-600 mt-2 leading-relaxed">
                      {j.desc}
                    </p>
                  </article>
                ))}
              </div>
              <div className="bg-forest text-cream rounded-2xl p-7 md:p-9">
                <p className="kicker !text-gold">Areas of responsibility</p>
                <h3 className="font-display text-3xl mt-3 mb-5">
                  Supporting farmers, strengthening communities.
                </h3>
                {[
                  "Demand-responsive agricultural extension",
                  "Farmer training and technology demonstrations",
                  "Climate adaptation and crop diversification",
                  "Bangladesh GAP under the PARTNER programme",
                  "Agricultural input coordination and monitoring",
                  "Research–extension and institutional coordination",
                ].map((t) => (
                  <p
                    key={t}
                    className="flex gap-3 py-3 border-t border-white/[.15] text-sm leading-relaxed"
                  >
                    <span className="text-gold">✳</span>
                    {t}
                  </p>
                ))}
              </div>
            </div>
            <div className="mt-16">
              <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
                <div>
                  <p className="kicker">Fieldwork gallery</p>
                  <h3 className="font-display text-3xl text-forest mt-2">
                    Agriculture in action.
                  </h3>
                </div>
                <div
                  className="flex flex-wrap gap-2"
                  aria-label="Filter fieldwork"
                >
                  {["All", "Technology", "Training", "Community"].map((t) => (
                    <button
                      key={t}
                      onClick={() => setFilter(t)}
                      aria-pressed={filter === t}
                      className={`px-4 py-2 rounded-full text-sm border border-moss/30 ${filter === t ? "bg-forest text-white" : "bg-white text-forest hover:bg-cream"}`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {photos
                  .filter((p) => filter === "All" || p.type === filter)
                  .map((p) => (
                    <button
                      key={p.file}
                      onClick={() => setSelected(p)}
                      className="group text-left bg-white rounded-xl overflow-hidden border border-forest/10 hover:shadow-lg transition"
                    >
                      <div className="aspect-[16/10] overflow-hidden">
                        <img
                          loading="lazy"
                          src={img(p.file)}
                          alt={p.title}
                          className="h-full w-full object-cover group-hover:scale-105 transition duration-500"
                        />
                      </div>
                      <div className="p-5">
                        <p className="text-[10px] uppercase tracking-widest text-moss font-semibold">
                          {p.type}
                        </p>
                        <h4 className="font-semibold text-lg text-forest mt-1">
                          {p.title} <span aria-hidden="true">↗</span>
                        </h4>
                        <p className="text-sm text-stone-600 mt-2">{p.desc}</p>
                      </div>
                    </button>
                  ))}
              </div>
            </div>
          </div>
        </section>

        {/* Achievement */}
        <section id="achievement" className="wrap section">
          <Heading
            eyebrow="03 / Achievement"
            title="Research & recognition."
            description="Academic fellowships, peer-reviewed research and continuing professional development."
          />
          <div className="grid md:grid-cols-2 gap-5 mb-12">
            {[
              [
                "2022",
                "JDS Master’s Fellowship",
                "Japanese Grant Aid for Human Resource Development Scholarship",
              ],
              [
                "2013",
                "NST Fellowship",
                "Ministry of Science and Technology, Bangladesh",
              ],
            ].map(([y, t, d]) => (
              <article key={y} className="panel">
                <span className="text-moss text-sm font-semibold">
                  FELLOWSHIP · {y}
                </span>
                <h3 className="font-display text-2xl text-forest mt-3">{t}</h3>
                <p className="text-stone-600 mt-2">{d}</p>
              </article>
            ))}
          </div>
          <h3 className="font-display text-3xl text-forest mb-5">
            Selected publications
          </h3>
          <div className="space-y-4">
            {papers.map((p) => (
              <article
                key={p.doi}
                className="panel flex flex-col md:flex-row gap-5 md:items-center"
              >
                <span className="font-display text-3xl text-moss">
                  {p.year}
                </span>
                <div className="flex-1">
                  <h4 className="text-lg font-semibold text-forest">
                    {p.title}
                  </h4>
                  <p className="text-sm text-stone-600 mt-2">{p.journal}</p>
                </div>
                <a
                  className="button-outline shrink-0"
                  href={`https://doi.org/${p.doi}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  Read paper ↗
                </a>
              </article>
            ))}
          </div>
          <div className="mt-12">
            <h3 className="font-display text-3xl text-forest mb-5">
              Professional development
            </h3>
            <div className="flex flex-wrap gap-2">
              {[
                "Quality seed production & storage",
                "32nd BCS Agriculture Cadre induction",
                "Land & soil resource utilization",
                "Disaster management",
                "Apiculture",
                "Foundation training",
                "Training of Trainers",
                "Eco-friendly plant protection",
              ].map((t) => (
                <span
                  key={t}
                  className="px-4 py-2 bg-cream rounded-full border border-moss/20 text-sm text-forest"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="bg-forest text-cream">
          <div className="wrap py-14 md:py-20 flex flex-col md:flex-row gap-8 md:items-center justify-between">
            <div>
              <p className="kicker !text-gold">Connect</p>
              <h2 className="font-display text-4xl md:text-5xl mt-3">
                Let’s grow knowledge.
              </h2>
              <p className="mt-4 text-cream/80 max-w-lg">
                For academic collaboration, agricultural research and
                professional inquiries.
              </p>
            </div>
            <a
              className="inline-flex items-center gap-4 px-6 py-4 bg-cream text-forest rounded-full font-semibold break-all"
              href="mailto:naimasultanaua@gmail.com"
            >
              naimasultanaua@gmail.com ↗
            </a>
          </div>
        </section>
      </main>
      <footer className="bg-[#102d24] text-cream/80">
        <div className="wrap py-6 flex flex-wrap justify-between gap-3 text-xs">
          <p>
            © {new Date().getFullYear()} Naima Sultana · Personal professional
            portfolio
          </p>
          <a href="#home">Back to top ↑</a>
        </div>
      </footer>
      {selected && (
        <div
          className="fixed inset-0 z-50 bg-black/85 p-4 flex items-center justify-center"
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
          onClick={() => setSelected(null)}
        >
          <div
            className="max-w-4xl w-full bg-white rounded-xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center p-4">
              <h3 className="font-semibold text-forest">{selected.title}</h3>
              <button
                autoFocus
                className="text-2xl px-3"
                onClick={() => setSelected(null)}
                aria-label="Close image"
              >
                ×
              </button>
            </div>
            <img
              src={img(selected.file)}
              alt={selected.title}
              className="w-full max-h-[65vh] object-contain bg-stone-100"
            />
            <p className="p-4 text-stone-600">{selected.desc}</p>
          </div>
        </div>
      )}
    </>
  );
}
createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
