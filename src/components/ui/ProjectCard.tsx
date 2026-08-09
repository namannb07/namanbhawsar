import { Project } from '@/data/projects';
import styles from './ProjectCard.module.css';

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <div className={`${styles.projCard} corner-box`}>
      <div className={styles.projHead}>
        <span className={styles.projName}>{project.name}</span>
        <span className={styles.projIdx}>{project.id}</span>
      </div>
      <p className={styles.projDesc}>{project.description}</p>
      <div className={styles.projTags}>
        {project.tags.map((tag, i) => (
          <span key={i} className={styles.tag}>
            {tag}
          </span>
        ))}
      </div>
      <div className={styles.projLinks}>
        {project.github && (
          <a href={project.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
        )}
        {project.demo && (
          <a href={project.demo} target="_blank" rel="noopener noreferrer">
            Live Demo
          </a>
        )}
      </div>
    </div>
  );
}
