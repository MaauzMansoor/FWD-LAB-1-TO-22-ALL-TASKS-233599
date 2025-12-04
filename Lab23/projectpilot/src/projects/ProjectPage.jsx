import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { projectAPI } from './projectAPI';
import ProjectDetail from './ProjectDetail';

function ProjectPage() {
  const { id } = useParams();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadProject() {
      setLoading(true);
      try {
        const data = await projectAPI.find(id);
        setProject(data);
      } catch (e) {
        setError(e.message);
      } finally {
        setLoading(false);
      }
    }
    loadProject();
  }, [id]);

  if (loading) {
    return (
      <div className="center-page">
        <span className="spinner primary"></span>
        <p>Loading...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="row">
        <div className="card large error">
          <section>
            <p>
              <span className="icon-alert inverse"></span>
              {error}
            </p>
          </section>
        </div>
      </div>
    );
  }

  return <ProjectDetail project={project} />;
}

export default ProjectPage;
