import Link from 'next/link'
import Image from 'next/image'

const work = [
  ['LepisAI', 'Simulating clinical trials with AI agents.', 'LepisAI'],
  ['Sodacan', 'A command-line tool for transforming datasets.', 'Sodacan'],
  ['Barnacles', 'Detecting and outlining barnacles in photos.', 'Barnacles'],
]

export default function Home() {
  return (
    <main className="mx-auto max-w-[650px] px-6 py-14 sm:py-24 text-[16px] leading-7 text-neutral-700 [&_a]:underline [&_a]:decoration-neutral-300 [&_a]:underline-offset-4 hover:[&_a]:decoration-accent">
      <header id="about" className="flex items-center gap-5">
        <Image src="/me.jpg" alt="" width={72} height={72} priority className="size-16 sm:size-[72px] object-cover rounded-full" />
        <h1 className="text-4xl sm:text-5xl tracking-tight text-text-primary font-medium">Arses Prasai</h1>
      </header>

      <div className="mt-8 space-y-4">
        <p>I’m from Kathmandu, Nepal, and I study computer science and mathematics at Dartmouth. I’m interested in how machine learning models work and how to make them more efficient.</p>
        <p id="experience" className="scroll-mt-8">At Dartmouth’s JIN Lab, I study how diffusion models use words to generate images. Previously, I worked on chip design at SENSE Lab.</p>
        <p>Outside of school, I hike, snowboard, and cheer for Bayern Munich.</p>
      </div>

      <section id="projects" className="mt-10 scroll-mt-8">
        <h2 className="text-2xl font-medium text-text-primary">Selected projects</h2>
        <ul className="mt-3 space-y-3 sm:space-y-2">
          {work.map(([name, description, repo]) => (
            <li key={repo} className="sm:grid sm:grid-cols-[7rem_1fr]">
              <a className="font-medium text-accent" href={`https://github.com/arses-ui/${repo}`}>{name}</a>
              <span className="block">{description}</span>
            </li>
          ))}
        </ul>
      </section>

      <nav id="contact" aria-label="Contact and links" className="mt-10 border-t pt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm text-accent">
        <a href="mailto:arses.prasai@dartmouth.edu">Email</a>
        <a href="https://github.com/arses-ui">GitHub</a>
        <a href="https://linkedin.com/in/arses-prasai">LinkedIn</a>
        <a href="/resume.pdf">Résumé</a>
        <Link href="/coding">Coding activity</Link>
        <Link href="/blog">Blog</Link>
      </nav>
    </main>
  )
}
