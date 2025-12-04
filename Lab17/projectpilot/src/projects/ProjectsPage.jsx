import { useState, useEffect } from 'react';
import ProjectList from './ProjectList';
import { Project } from './Project';

function ProjectsPage() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(undefined);

  useEffect(() => {
    async function loadProjects() {
      setLoading(true);
      try {
        const response = await fetch('http://localhost:4000/projects');
        const data = await response.json();
        if (response.ok) {
          setProjects(data.map(p => new Project(p)));
        } else {
          throw new Error('Error loading projects');
        }
      } catch (e) {
        setError(e.message);
      } finally {
        setLoading(false);
      }
    }
    loadProjects();
  }, []);

  const saveProject = (project) => {
    let updatedProjects = projects.map((p) => {
      return p.id === project.id ? project : p;
    });
    setProjects(updatedProjects);
  };

  return (
    <>
      <h1>Projects</h1>
      {error && (
        <div className="row">
          <div className="card large error">
            <section>
              <p><span className="icon-alert inverse"></span>{error}</p>
            </section>
          </div>
        </div>
      )}
      {loading && (
        <div className="center-page">
          <span className="spinner primary"></span>
          <p>Loading...</p>
        </div>
      )}
      {!loading && !error && (
        <ProjectList projects={projects} onSave={saveProject} />
      )}
    </>
  );
}

export default ProjectsPage;
