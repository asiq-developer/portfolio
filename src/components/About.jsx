import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import profile from '../assets/profile.png'
import ideelit from '../assets/Ideelit.png'
import vinsup from '../assets/vinsuplogo1.svg'

const details = [
  { label: 'Name', value: 'Mohammed Asiq' },
  { label: 'Role', value: 'Full Stack Developer' },
  { label: 'Location', value: 'Madurai, Tamil Nadu' },
  { label: 'Languages', value: 'Tamil, English' },
]

const experience = [
  {
    id: '01',
    role: 'MERN Stack Developer',
    company: 'Ideelit Softwares LLP',
    initials: 'ID',
    logo: ideelit,
    period: 'Jun 2026 – Present',
    points: [
      'Develop and maintain web and mobile apps with the MERN stack in Agile teams.',
      'Build and manage CI/CD pipelines with Jenkins, SonarQube, Docker, and Docker Compose.',
      'Use Git, Bitbucket, and Linux for version control, deployment, and releases.',
    ],
  },
  {
    id: '02',
    role: 'MERN Stack Intern',
    company: 'Vinsup Infotech',
    initials: 'VI',
    logo: vinsup,
    period: 'Apr 2025 – May 2025',
    points: [
      'Built RESTful APIs with Node.js and Express.js to support backend features.',
      'Built responsive React.js components and connected them to backend APIs.',
      'Debugged, tested, and built features with the development team.',
    ],
  },
]

const education = [
  {
    id: '01',
    degree: 'Master of Computer Applications (MCA)',
    school: 'Madurai Kamaraj University',
    gpa: '7.10 / 10',
  },
  {
    id: '02',
    degree: 'Bachelor of Computer Applications (BCA)',
    school: 'Wakf Board College',
    gpa: '6.81 / 10',
  },
]

const stats = [
  { value: '5', label: 'Full-stack apps built' },
  { value: '2', label: 'Professional roles' },

]

// Shows the company logo, or initials if the file is missing or fails to load.
const CompanyLogo = ({ src, name, initials }) => {
  const [failed, setFailed] = useState(false)

  if (!src || failed) {
    return (
      <div
        aria-hidden="true"
        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-line bg-page font-mono text-sm font-semibold text-brand"
      >
        {initials}
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={`${name} logo`}
      onError={() => setFailed(true)}
      className="h-12 w-12 shrink-0 rounded-xl border border-line bg-white object-contain p-1.5"
    />
  )
}

const About = () => {
  const SplitText = ({ text, delay = 0, className = "" }) => (
  <span className={className}>
    <span className="sr-only">{text}</span>
    <span aria-hidden="true">
      {Array.from(text).map((char, i) => (
        <span
          key={i}
          className="inline-block animate-letter-in motion-reduce:animate-none"
          style={{ animationDelay: `${delay + i * 70}ms` }}
        >
          {char === " " ? "\u00A0" : char}
        </span>
      ))}
    </span>
  </span>
);

  return (
    <main id='about' className="min-h-screen bg-page px-6 pt-32 pb-24 md:pb-32">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <header className="mb-12 md:mb-16">
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.25em] text-accent">
            About me
          </p>
          {/* <h1 className="font-serif text-4xl font-semibold leading-none tracking-tight text-ink sm:text-6xl md:text-7xl">
            I'm Mohammed<span className="italic text-brand">.</span>
          </h1> */}
<p className="mt-6 font-mono max-w-4xl text-2xl leading-snug text-ink sm:text-3xl md:text-4xl">
  A <span className="italic text-brand">Full-Stack Developer</span> who builds
  modern web and mobile applications, from databases and APIs to clean,
  responsive user interfaces.
</p>
        </header>

        {/* Summary */}
   <div className="rounded-3xl border border-line  bg-card p-7 md:p-9">
  <p className="font-mono text-xs uppercase tracking-widest text-brand">Summary</p>

<div className="mt-4 space-y-4 text-[15px] leading-relaxed text-muted">
  <p>
    I'm an MCA graduate and Full-Stack Developer with professional internship experience in software development and DevOps.
  </p>
  <p>
I develop, deploy, and manage modern web and mobile applications, from backend APIs and databases to clean, responsive user interfaces.  </p>
</div>

  <dl className="mt-7 grid gap-x-6 gap-y-5 border-t border-line pt-7 sm:grid-cols-2">
    {details.map((d) => (
      <div key={d.label}>
        <dt className="font-mono text-xs uppercase tracking-widest text-muted">
          {d.label}
        </dt>
        <dd className="mt-1 text-[15px] text-ink">{d.value}</dd>
      </div>
    ))}
  </dl>
</div>

        {/* Experience */}
        <section className="mt-12 md:mt-16" aria-labelledby="experience-heading">
          <h2
            id="experience-heading"
            className="mb-6 font-serif text-3xl font-semibold text-ink md:text-4xl"
          >
            Experience
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            {experience.map((job) => (
              <article
                key={job.id}
                className="rounded-3xl border border-line bg-card p-7 transition-colors duration-300 hover:border-brand md:p-8"
              >
                <div className="flex items-start gap-4">
                  <CompanyLogo src={job.logo} name={job.company} initials={job.initials} />
                  <div className="min-w-0">
                    <p className="font-mono text-xs tracking-widest text-brand">{job.period}</p>
                    <h3 className="mt-2 font-serif  text-xl sm:text-2xl font-semibold text-ink">{job.role}</h3>
                    <p className="mt-1 text-sm text-muted">{job.company}</p>
                  </div>
                </div>

                <ul className="mt-5 space-y-2 text-sm leading-relaxed text-muted">
                  {job.points.map((point) => (
                    <li key={point} className="flex gap-3">
                      <span className="text-accent">→</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        {/* Education */}
        <section className="mt-12 md:mt-16" aria-labelledby="education-heading">
          <h2
            id="education-heading"
            className="mb-6 font-serif text-3xl font-semibold text-ink md:text-4xl"
          >
            Education
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            {education.map((item) => (
              <article
                key={item.id}
                className="rounded-3xl border border-line bg-card p-7 transition-colors duration-300 hover:border-brand"
              >
                <p className="font-mono text-xs tracking-widest text-brand">GPA {item.gpa}</p>
                <h3 className="mt-2 font-serif text-xl font-semibold text-ink">{item.degree}</h3>
                <p className="mt-1 text-sm text-muted">{item.school}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Stats */}
    <div className="mt-12 grid gap-4 sm:grid-cols-2 md:mt-16 md:mx-auto md:max-w-2xl">
  {stats.map((s) => (
    <div key={s.label} className="rounded-3xl border border-line bg-card p-6 text-center">
      <p className="font-serif text-4xl font-semibold text-accent">{s.value}</p>
      <p className="mt-2 text-sm text-muted">{s.label}</p>
    </div>
  ))}
</div>

        {/* Call to action */}
        <div className="mt-12 flex flex-col gap-6 rounded-3xl border border-line bg-card p-7 sm:flex-row sm:items-center sm:justify-between md:mt-16 md:p-9">
          <p className="max-w-md font-serif text-2xl text-ink">
            Want to see the work or talk about a role?
          </p>
          <div className="flex flex-wrap gap-3">
       <a
  href="#projects"
  className="rounded-full bg-brand px-6 py-3 font-medium text-white transition-colors hover:bg-brand-hover"
>
  View projects
</a>
            <a
                href="https://drive.google.com/uc?export=download&id=1tAFgi0ndmaIszaKWM919FEoHg91No8Vo"

              download
              className="rounded-full border border-line px-6 py-3 font-medium text-ink transition-colors hover:border-brand hover:text-brand"
            >
              Download resume
            </a>
          </div>
        </div>
      </div>
    </main>
  )
}

export default About