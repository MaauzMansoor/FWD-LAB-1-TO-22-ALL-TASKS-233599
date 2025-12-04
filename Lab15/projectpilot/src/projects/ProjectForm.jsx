import { useState } from 'react';
import PropTypes from 'prop-types';
import { Project } from './Project';

function ProjectForm({ project, onSave, onCancel }) {
  const [editedProject, setEditedProject] = useState(project);

  const handleChange = (event) => {
    const { type, name, value, checked } = event.target;
    let updatedValue = type === 'checkbox' ? checked : value;
    
    if (type === 'number') {
      updatedValue = Number(updatedValue);
    }

    const change = {
      [name]: updatedValue,
    };

    let updatedProject;
    setEditedProject((p) => {
      updatedProject = new Project({ ...p, ...change });
      return updatedProject;
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onSave(editedProject);
  };

  return (
    <form className="input-group vertical" onSubmit={handleSubmit}>
      <label htmlFor="name">Project Name</label>
      <input 
        type="text" 
        name="name" 
        placeholder="enter name" 
        value={editedProject.name}
        onChange={handleChange}
      />
      <label htmlFor="description">Project Description</label>
      <textarea 
        name="description" 
        placeholder="enter description" 
        value={editedProject.description}
        onChange={handleChange}
      />
      <label htmlFor="budget">Project Budget</label>
      <input 
        type="number" 
        name="budget" 
        placeholder="enter budget" 
        value={editedProject.budget}
        onChange={handleChange}
      />
      <label htmlFor="isActive">Active?</label>
      <input 
        type="checkbox" 
        name="isActive" 
        checked={editedProject.isActive}
        onChange={handleChange}
      />
      <div className="input-group">
        <button className="primary bordered medium">Save</button>
        <span />
        <button type="button" className="bordered medium" onClick={onCancel}>
          cancel
        </button>
      </div>
    </form>
  );
}

ProjectForm.propTypes = {
  project: PropTypes.instanceOf(Project),
  onSave: PropTypes.func.isRequired,
  onCancel: PropTypes.func.isRequired
};

export default ProjectForm;
