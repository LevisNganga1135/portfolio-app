import ProjectCard from './ProjectCard';

function ProjectList({ projects, onDelete }) {
  if (projects.length === 0) {
    return <p>No projects found.</p>;
  }

  return (
    <div className="project-list">
      {projects.map((p) => (
        <ProjectCard
          key={p.id}
          title={p.title}
          description={p.description}
          details={p.details}
          image={p.image}
          id={p.id}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}

export default ProjectList;