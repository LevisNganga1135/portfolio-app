import { useState, useEffect } from 'react';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import ProjectList from './components/ProjectList';
import ProjectForm from './components/ProjectForm';

const initialProjects = [
{
      id: 1,
      title: 'Amazing Spiderman 1',
      description: 'A teenager earns his powers after coming into contact with radioactive spider. Watch as his adventure unravels.',
      details: 'Made by Sony studios in partnership with Marvel Studios',
      image: 'https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcRqlZRtoH1B3Wj5_29Dr-BXIBL0_tNMULEA6ruBRQ4SYM4VCZbV'},
    {
      id: 2,
      title: 'Tenet',
      description: 'Take a walk with Mike as he ventures into time and space that opens up to a reality never seen before!',
      details: 'Made Universal Studios directed by Christopher Nolan',
      image: 'https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcT2BXI-jnVvsXmnfiAjcMKFzNRyjmVwbCTeLwYAuAO6MstrqOZ5'
    },
    {
      id: 3,
      title: 'From',
      description: 'A science fiction horror series about a nightmarish town in middle America that traps everyone who enters',
      details: 'Made by MGM+ and Paramount studios',
      image: 'https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcSiik5j4F0X0G6zd1pIFcBXVw0028ZFf9ehVSbIUFeSxnbm5yaR'
    },
  ];



function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [projects, setProjects] = useState(() => {
    const saved = localStorage.getItem('projects');
    return saved ? JSON.parse(saved) : initialProjects;
  });

  useEffect(() => {
    localStorage.setItem('projects', JSON.stringify(projects));
  }, [projects]);

  const filtered = projects.filter((p) =>
    p.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddProject = (newProject) => {
    setProjects([...projects, newProject]);
  };

  const handleDeleteProject = (id) => {
    setProjects(projects.filter((p) => p.id !== id));
  };

  const handleReset = () => {
  setProjects(initialProjects);
};

  return (
    <div>
      <Header />
      <button onClick={handleReset}>Reset to Default</button>
      <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />
      <ProjectForm onAddProject={handleAddProject} />
      <ProjectList projects={filtered} onDelete={handleDeleteProject} />
    </div>
  );
}

export default App;