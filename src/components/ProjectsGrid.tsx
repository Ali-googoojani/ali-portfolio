import ProjectCard from './ProjectCard'
import './ProjectsGrid.css'
function ProjectsGrid() {
    return (
        <div className="project-grid">
            <h1>Projects</h1>

            <div className="grid">
                <ProjectCard imagePath='/logo.png' title='Project #1'/>
                <ProjectCard imagePath='/logo.png' title='Project #2'/>
                <ProjectCard imagePath='/logo.png' title='Project #3'/>
            </div>
        </div>
    )
}

export default ProjectsGrid