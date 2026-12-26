import { useParams } from 'react-router'
import './ProjectDetails.css'
import MakeBadget from '../utils/MakeBadget';
import { projects as data } from './ProjectsData';
function ProjectDetails() {
    const projectId = useParams();

    return (
        <section className='project-detail'>
            
            <img src="/logo.png" alt="project-image" />
            <span className='project-title'>{data[Number(projectId?.id)]?.title}</span>

            <div className='details'>
                <div className='technologies'>
                    {data[Number(projectId?.id)]?.technologies.map((item) => {
                        const techName = item.replaceAll(" ", "").toLocaleLowerCase();
                        return (
                            <MakeBadget badgetName={`/${techName}.png`} title={techName} />
                        );
                    })}
                </div>
                <div className='describe'>
                    <p>
                        {data[Number(projectId?.id)]?.description}
                    </p>
                    <span className='h-line'></span>
                    <div className="link-container">
                        {data[Number(projectId?.id)]?.githubUrl && (
                            <a
                                className="project-link github-link"
                                href={data[Number(projectId?.id)]?.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <img src="/github.png" alt="" />
                                <span>GitHub</span>
                            </a>
                        )}

                        {data[Number(projectId?.id)]?.liveUrl && (
                            <a
                                className="project-link live-link"
                                href={data[Number(projectId?.id)]?.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <img src="/livedemo.png" alt="" />
                                <span>Live Demo</span>
                            </a>
                        )}
                    </div>
                </div>
            </div>
        </section>
    )
}

export default ProjectDetails