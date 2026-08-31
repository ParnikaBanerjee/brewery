import Hero from '@/components/Hero';
import ProjectCard from '@/components/ProjectCard';
import GsapReveal from '@/components/GsapReveal';
import Marquee from '@/components/Marquee';

// Swap these for your own artwork. Put images in /public/work/ and
// reference them as '/work/filename.jpg'.
const projects = [
  { title: 'Ashwood Keeper', category: 'Character Design', imageSrc: '/work/rosalina.jpg' },
  { title: 'The Long Coast', category: 'Landscape', imageSrc: '/work/rosalina.jpg' },
  { title: 'Storm Chapter 3', category: 'Storyboard', imageSrc: '/work/rosalina.jpg' },
  { title: 'Portrait Study', category: 'Portrait', imageSrc: '/work/rosalina.jpg' },
];

export default function Home() {
  return (
    <main>
      <Hero />
      <Marquee/>
      <GsapReveal className="px-8 md:px-16 py-24">
        <h2 className="font-display text-3xl md:text-5xl max-w-2xl">
          Selected Work
        </h2>
      </GsapReveal>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-8 px-8 md:px-16 pb-32">
        {projects.map((project) => (
          <ProjectCard key={project.title} {...project} />
        ))}
      </section>
    </main>
  );
}
