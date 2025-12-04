import { useState } from 'react';
import PropTypes from 'prop-types';
import { Project } from './Project';
import { useSaveProject } from './projectHooks';

function ProjectForm({ project: initialProject, onCancel }) {
  const [project, setProject] = useState(initialProject);
  const [errors, setErrors] = useState({
    name: '',
    description: '',
    budget: '',
  });

  const { mutate: saveProject, isPending } = useSaveProject();

  const handleChange = (event) => {
    const { name, value, checked, type } = event.target;
    let updatedValue = type === 'checkbox' ? checked : value;

    if (type === 'number') {
      updatedValue = Number(updatedValue);
    }

    const updatedProject = new Project({ ...project, [name]: updatedValue });
    setProject(updatedProject);
    setErrors(() => validate(updatedProject));
  };

  function validate(project) {
    let errors = { name: '', description: '', budget: '' };

    if (project.name.length === 0) {
      errors.name = 'Name is required.';
    } else if (project.name.length < 3) {
      errors.name = 'Name needs to be at least 3 characters.';
    }

    if (project.description.length === 0) {
      errors.description = 'Description is required.';
    }

    if (project.budget === 0) {
      errors.budget = 'Budget must be more than $0.';
    }

    return errors;
  }

  function isValid() {
    return (
      errors.name.length === 0 &&
      errors.description.length === 0 &&
      errors.budget.length === 0
    );
  }

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!isValid()) return;
    saveProject(project);
  };

  return (
    <form className="input-group vertical" onSubmit={handleSubmit}>
      {isPending && <span className="toast">Saving...</span>}
      
      <label htmlFor="name">Project Name</label>
      <input
        type="text"
        name="name"
        placeholder="Enter name"
        value={project.name}
        onChange={handleChange}
      />
      {errors.name.length > 0 && (
        <div className="card error">
          <p>{errors.name}</p>
        </div>
      )}

      <label htmlFor="description">Project Description</label>
      <textarea
        name="description"
        placeholder="Enter description"
        value={project.description}
        onChange={handleChange}
      />
      {errors.description.length > 0 && (
        <div className="card error">
          <p>{errors.description}</p>
        </div>
      )}

      <label htmlFor="budget">Project Budget</label>
      <input
        type="number"
        name="budget"
        placeholder="Enter budget"
        value={project.budget}
        onChange={handleChange}
      />
      {errors.budget.length > 0 && (
        <div className="card error">
          <p>{errors.budget}</p>
        </div>
      )}

      <label htmlFor="isActive">Active?</label>
      <input
        type="checkbox"
        name="isActive"
        checked={project.isActive}
        onChange={handleChange}
      />

      <div className="input-group">
        <button className="primary" type="submit" disabled={isPending}>
          Save
        </button>
        <button type="button" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  );
}

ProjectForm.propTypes = {
  project: PropTypes.instanceOf(Project).isRequired,
  onCancel: PropTypes.func.isRequired,
};

export default ProjectForm;
