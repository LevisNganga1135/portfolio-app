import { useState } from 'react';
import './ProjectForm.css';

function ProjectForm({ onAddProject }) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    details: '',
    image: ''
  });

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  }
  function handleSubmit() {
  if (!formData.title || !formData.description || !formData.details) {
    alert('Please fill in all required fields');
    return;
  }
  
  const newProject = {
    id: Date.now(),
    ...formData
  };
  
  onAddProject(newProject);
  
  setFormData({
    title: '',
    description: '',
    details: '',
    image: ''
  });
}

  return (
    <div className="project-form">
      <input
        type="text"
        name="title"
        placeholder="Project Title"
        value={formData.title}
        onChange={handleChange}
        required
      />
      <textarea
        name="description"
        placeholder="Project Description"
        value={formData.description}
        onChange={handleChange}
        required
      />
      <input
        type="text"
        name="details"
        placeholder="Project Details"
        value={formData.details}
        onChange={handleChange}
        required
      />
      <input
        type="url"
        name="image"
        placeholder="Image URL"
        value={formData.image}
        onChange={handleChange}
      />
      <button onClick={handleSubmit}>Add Project</button>
    </div>
  );
}

export default ProjectForm;