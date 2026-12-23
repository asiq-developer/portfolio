import React from 'react'

// `level` is 1–5. Edit these to match your real experience.
const skillGroups = [
  {
    id: '01',
    title: 'Frontend',
    note: 'Where I spend most of my time, building screens people actually use.',
    span: 'md:col-span-4',
    skills: [
      { name: 'JavaScript (ES6+), TypeScript', level: 5 },
      { name: 'React.js, React Native, Redux', level: 5 },
      { name: 'HTML5, CSS3, Tailwind CSS', level: 5 },
    ],
  },
  {
    id: '02',
    title: 'Backend',
    note: 'APIs that stay predictable, secure, and easy to build on.',
    span: 'md:col-span-2',
    skills: [
      { name: 'Node.js, Express.js, SQL', level: 4 },
      { name: 'REST APIs, JWT Authentication', level: 5 },
    ],
  },
  {
    id: '03',
    title: 'Database',
    note: 'Schemas that stay clear today and hold up as data grows.',
    span: 'md:col-span-2',
    skills: [
      { name: 'MongoDB', level: 4 },
      { name: 'PostgreSQL', level: 3 },
      { name: 'Firebase', level: 3 },
    ],
  },
  {
    id: '04',
    title: 'DevOps & Tools',
    note: 'Containers and pipelines so shipping feels routine, not risky.',
    span: 'md:col-span-4',
    skills: [
      { name: 'Linux', level: 4 },
      { name: 'Git & GitHub', level: 5 },
      { name: 'Postman', level: 4 },
      { name: 'VS Code', level: 5 },
      { name: 'Docker Compose', level: 4 },
      { name: 'Jenkins', level: 3 },
    
    ],
  },
  {
    id: '05',
    title: 'Deployment',
    note: 'Getting projects live where people can try them.',
    span: 'md:col-span-6',
    skills: [
      { name: 'Netlify', level: 5 },
      { name: 'Render', level: 5 },
      { name: 'Vercel', level: 4 },
    ],
  },
]

const currentlyLearning = ['Kubernetes', 'Next.js']

const Level = ({ value }) => (
  <div className="flex gap-1" role="img" aria-label={`Level ${value} of 5`}>
    {Array.from({ length: 5 }, (_, i) => (
      <span
        key={i}
        className={`h-1 w-4 rounded-full ${i < value ? 'bg-accent' : 'bg-line'}`}
      />
    ))}
  </div>
)

const Skills = () => {
  return (
    <section id="skills"  className=" bg-slate-950  px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <header  className="mb-12 grid gap-6 md:mb-16 md:grid-cols-2 md:items-start">
          <div>
            <p className="mb-4 font-mono text-xs uppercase tracking-[0.25em] text-accent">
              Toolbox
            </p>
            <h2  className="font-serif text-5xl font-semibold leading-none tracking-tight text-ink sm:text-6xl md:text-7xl">
              Skills<span className="italic text-brand">.</span>
            </h2>
          </div>
          <p className="max-w-sm text-base leading-relaxed text-muted md:justify-self-end md:text-lg">
            The tools I use day to day. I choose them for what they help me ship,
            not for how long they look on a list.
          </p>
        </header>

        {/* Bento grid */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-6">
          {skillGroups.map((group) => (
            <article
              key={group.title}
              className={`group flex flex-col rounded-3xl border border-line bg-card p-7 transition-colors duration-300 hover:border-brand md:p-8 ${group.span}`}
            >
              <p className="font-mono text-xs tracking-widest text-brand">{group.id}</p>
              <h3 className="mt-2 font-serif text-3xl font-semibold text-ink md:text-4xl">
                {group.title}
              </h3>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
                {group.note}
              </p>

              <ul className="mt-8 mb-0 flex-1 divide-y divide-line self-stretch">
                {group.skills.map((skill) => (
                  <li
                    key={skill.name}
                    className="flex items-center justify-between gap-4 py-3"
                  >
                    <span className="text-[15px] text-ink">{skill.name}</span>
                    <Level value={skill.level} />
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        {/* Footer */}
        <footer className="mt-12 flex flex-col gap-3 border-t border-line pt-6 sm:flex-row sm:items-center sm:gap-6">
          <span className="font-mono text-xs uppercase tracking-widest text-muted">
            Currently exploring
          </span>
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-ink">
            {currentlyLearning.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="text-accent">→</span>
                {item}
              </li>
            ))}
          </ul>
        </footer>
      </div>
    </section>
  )
}

export default Skills
