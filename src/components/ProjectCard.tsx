import "./ProjectCard.css"

interface projectCardProps {
  imagePath: string
  title: string;
  onClick?: () => void;
}
function ProjectCard({ imagePath, title, onClick }: projectCardProps) {
  return (
    <div className="background-card">
      <div className='card' onClick={() => { onClick?.() }}>
        <div className='header'>
          <img src={imagePath} alt="project_card" loading="lazy" />
        </div>
        <div className='footer'>
          <div className="card-title">{title}</div>
        </div>
      </div>
    </div>
  )
}

export default ProjectCard