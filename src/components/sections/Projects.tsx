import SectionHeading from '../ui/SectionHeading';
import ProjectCard from '../ui/ProjectCard';
import { projects } from '@/data/projects';
import styles from './Projects.module.css';

export default function Projects() {
  return (
    <section id="projects" className="section wrap reveal">
      <SectionHeading
        command="ls -la ./projects"
        titlePrefix="Featured"
        accentTitle="Projects"
      />

      <div className={styles.projGrid}>
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}
