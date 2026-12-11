import "./ProjectCard.css"

interface projectCardProps {
  imagePath: string
  title: string;
}
function ProjectCard({ imagePath, title }: projectCardProps) {
  return (
    <div className="background-card">
      <div className='card'>
        <div className='header'>
          <img src={imagePath} alt="project_card" />
        </div>
        <div className='footer'>
          <div className="card-title">{title}</div>
        </div>
      </div>
    </div>
  )
}

export default ProjectCard