import './ProjectCard.css';


import { useState } from 'react';

function ProjectCard({ title, description, details, image, id, onDelete }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="project-card" onClick={() => setExpanded(!expanded)}>
     
     {image && (
        <img src={image} alt={title} className="project-image" />
      )}

     <h2>{title}</h2>
      <p>{description}</p>

      {expanded && (
        <div className="project-details">
          <p>{details}</p>
        </div>
      )}

      <button>{expanded ? 'Show Less ▲' : 'Show More ▼'}</button>

      <button
        onClick={(e) => {
          e.stopPropagation();
          onDelete(id);
        }}
      > Delete </button>
    </div>
  );
}

export default ProjectCard;