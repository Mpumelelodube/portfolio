import { skills } from '../data/skills'
import {
  SiReact,
  SiAngular,
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiNodedotjs,
  SiLaravel,
  SiSpringboot,
  SiPostgresql,
  SiGooglecloud,
  SiFirebase,
  SiDocker,
  SiGithubactions,
  SiFigma,
  SiGitlab,
  SiStorybook,
} from 'react-icons/si'
import { FaMobileAlt, FaServer } from 'react-icons/fa'

const iconMap = {
  React: SiReact,
  'React Native': FaMobileAlt,
  Expo: FaMobileAlt,
  Angular: SiAngular,
  'Next.js': SiNextdotjs,
  TypeScript: SiTypescript,
  Tailwind: SiTailwindcss,
  'Node.js': SiNodedotjs,
  Express: FaServer,
  Laravel: SiLaravel,
  'Java (Spring)': SiSpringboot,
  PostgreSQL: SiPostgresql,
  AWS: SiGooglecloud,
  GCP: SiGooglecloud,
  'Azure DevOps': FaServer,
  Firebase: SiFirebase,
  Docker: SiDocker,
  'GitHub Actions': SiGithubactions,
  'GitLab Pipelines': SiGitlab,
  Figma: SiFigma,
  Git: FaServer,
  ClickUp: FaServer,
  Storybook: SiStorybook,
}

export function TechStack() {
  return (
    <section id="stack" className="section">
      <div className="section__header">
        <p className="eyebrow">Toolkit</p>
        <h2>Delivering end-to-end without handoffs</h2>
        <p>
          From design handoff to production-ready code, I ship modern React,
          React Native/Expo, and Angular frontends backed by Laravel, Express,
          or Java services and the cloud infrastructure to keep them healthy.
        </p>
      </div>
      <div className="stack">
        {skills.map((group) => (
          <article key={group.category} className="stack__card">
            <h3>{group.category}</h3>
            <ul>
              {group.items.map((item) => {
                const Icon = iconMap[item]
                return (
                  <li key={item}>
                    {Icon && <Icon className="stack__icon" />}
                    <span>{item}</span>
                  </li>
                )
              })}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}

