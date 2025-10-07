import React from "react";

export default function ShantanuPortfolio() {
  const contact = {
    name: "Shantanu Purohit",
    location: "Gurgaon / Arjan Garh, New Delhi, India",
    phone: "+91 98937 91589",
    email: "shantanupurohit80@gmail.com",
    linkedin: "https://www.linkedin.com/in/shantanu-purohit-2346bb235/",
    resume: "/mnt/data/Shantanu_Purohit_Survey_Programmer_Resume.pdf",
  };

  const summary = `Dynamic and detail-oriented Survey Programmer with ~3 years of experience building complex, user-focused surveys using Forsta/Confirmit, JavaScript and SQL. I focus on reliable survey logic, clean UI/UX, and accurate data capture — delivering high-quality work under tight deadlines.`;

  const skills = [
    "Forsta / Confirmit",
    "JavaScript (including jQuery)",
    "HTML5 & CSS3",
    "SQL & Data Exports",
    "Excel & Power BI",
    "QA / Testing & Debugging",
    "Project coordination & client communication",
  ];

  const experience = [
    {
      role: "Survey Programmer",
      company: "Toluna India Pvt. Ltd.",
      period: "Nov 2022 – Present",
      bullets: [
        "Designed and scripted complex, responsive surveys in Forsta/Confirmit with advanced logic, quotas and validations.",
        "Customized UI/UX using HTML/CSS/JS to match client branding and improve respondent experience.",
        "Led kick-off calls, maintained trackers and coordinated with client services, fieldwork and data teams.",
        "Performed comprehensive QA and pre-launch checks to ensure error-free deployments.",
      ],
    },
    {
      role: "Mentor — Web Development & Java",
      company: "Coding Ninjas",
      period: "Aug 2022 – Nov 2022",
      bullets: [
        "Mentored 500+ students and resolved 1000+ doubts with a 4.65 average rating.",
      ],
    },
  ];

  const projects = [
    {
      title: "Global Multilingual Survey (Confirmit)",
      desc: "Scripting a large multilingual consumer survey with complex quotas, translation management and device-responsive design.",
    },
    {
      title: "Healthcare Outcomes Questionnaire",
      desc: "Built validated skip logic and real-time checks to ensure clinical-grade data capture for a market-research client.",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-slate-50 text-slate-900 p-6 md:p-12 font-sans">
      <header className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-6 mb-8">
        <div className="flex-1">
          <h1 className="text-4xl md:text-5xl font-extrabold">{contact.name}</h1>
          <p className="mt-2 text-sm md:text-base">Survey Programmer • Forsta / Confirmit • JavaScript</p>
          <p className="mt-4 text-sm text-slate-600 max-w-xl">{summary}</p>
          <div className="mt-4 flex gap-3 items-center">
            <a
              href={contact.resume}
              download
              className="inline-block rounded-lg border px-4 py-2 text-sm font-medium shadow-sm hover:bg-slate-100"
            >
              Download Resume
            </a>
            <a
              href={contact.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-block text-sm underline"
            >
              View LinkedIn
            </a>
          </div>
        </div>
        <div className="w-40 h-40 bg-slate-100 rounded-2xl flex items-center justify-center border">
          <div className="text-center p-4">
            <p className="text-xs text-slate-500">Profile</p>
            <p className="mt-2 font-medium">Survey Programmer</p>
            <p className="text-xs text-slate-400 mt-1">Gurgaon / New Delhi</p>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        <section className="md:col-span-2 bg-white rounded-2xl p-6 shadow-sm">
          <h2 className="text-2xl font-semibold mb-4">Experience</h2>
          <div className="space-y-6">
            {experience.map((exp, i) => (
              <article key={i} className="border-l-2 border-slate-100 pl-4">
                <div className="flex items-baseline justify-between">
                  <h3 className="font-semibold">{exp.role} — {exp.company}</h3>
                  <span className="text-sm text-slate-500">{exp.period}</span>
                </div>
                <ul className="mt-2 list-disc list-inside text-sm text-slate-700 space-y-1">
                  {exp.bullets.map((b, k) => (
                    <li key={k}>{b}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <h2 className="text-2xl font-semibold mt-8 mb-4">Projects</h2>
          <div className="space-y-4">
            {projects.map((p, i) => (
              <div key={i} className="p-4 bg-slate-50 rounded-lg">
                <h4 className="font-medium">{p.title}</h4>
                <p className="text-sm text-slate-600 mt-1">{p.desc}</p>
              </div>
            ))}
          </div>

        </section>

        <aside className="bg-white rounded-2xl p-6 shadow-sm">
          <h2 className="text-xl font-semibold mb-3">Contact</h2>
          <p className="text-sm">{contact.location}</p>
          <p className="text-sm mt-1">{contact.phone}</p>
          <p className="text-sm mt-1">{contact.email}</p>

          <h3 className="mt-6 font-semibold">Skills</h3>
          <ul className="mt-2 grid grid-cols-1 gap-2 text-sm">
            {skills.map((s, i) => (
              <li key={i} className="inline-block rounded-full px-3 py-1 border text-xs">{s}</li>
            ))}
          </ul>

          <h3 className="mt-6 font-semibold">Education</h3>
          <p className="text-sm mt-2">M.C.A — Manipal University, Jaipur (Expected Mar 2025)</p>
          <p className="text-sm mt-1">B.Sc (Computer Science) — Devi Ahilya Vishwavidyalaya, Indore (2021)</p>

          <div className="mt-6">
            <a
              href={contact.resume}
              download
              className="block text-center rounded-lg border px-4 py-2 text-sm font-medium"
            >
              Download CV
            </a>
          </div>
        </aside>
      </main>

      <footer className="max-w-4xl mx-auto mt-10 text-center text-sm text-slate-500">
        <p>Built with care — Shantanu Purohit</p>
      </footer>
    </div>
  );
}
