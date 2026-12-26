// import { useState } from 'react'
import ProjectCard from './ProjectCard';
import { useNavigate } from 'react-router';
import { projects as data } from './ProjectsData';
function Grid() {
    // const [page, setPage] = useState(1);
    const navigate = useNavigate();
    const changePath = (path: string) => {
        navigate(path);
    }
    return (
        <div>
           
            {
                data.length > 0 && (
                    <div className="grid">
                        {data?.map((project) => (
                            <ProjectCard
                                key={project.id}
                                imagePath={project.image}
                                title={project.title}
                                onClick={()=>changePath(`/project/${project.id}`)}
                            />
                        ))}
                    </div>
                )
            }
{/* 
            <div className="pagination">
                <button
                    onClick={() => setPage((prev) => prev - 1)}
                >
                    Previous
                </button>

                <span>Page {page}</span>

                <button
                    onClick={() => setPage((prev) => prev + 1)}
                >
                    Next
                </button>
            </div> */}
        </div>
    );

}

export default Grid