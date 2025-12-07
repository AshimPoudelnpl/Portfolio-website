import ProjectImage1 from '../assets/votingimage.jpg';
import ProjectImage2 from '../assets/passop.jpg';
import ProjectImage3 from '../assets/Todolist.jpg';
const projects = [
{
    id: 1,
    name:"Voting website",
    technology:"React,python with FastAPI",
    image: ProjectImage1,
    github:"https://github.com/AshimPoudelnpl/EMAT"
},{
    id: 2,
    name:"Passport Management System",
    technology:"React,Nodejs,Express,MongoDB",
    image: ProjectImage2,
    github:"https://github.com/AshimPoudelnpl/Password_manager"
},{
    id: 3,
    name:"To-Do List",
    technology:"React",
    image: ProjectImage3,
    github:"https://github.com/AshimPoudelnpl/Todo_list-iTask"
}
]
const Projects = () => {
  return (
    <div className="bg-black text-white py-20" id="projects">
      <div className="container mx-auto px-8 md:px-16 lg:px-24">
        <h2 className="text-4xl font-bold text-center mb-12"> My Projects</h2>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
            {projects.map((project)=>(
                <div key={project.id} className="bg-gray-900 p-6 rounded-lg hover:shadow-lg transform transition-transform duration-300 hover:scale-105">
                    <img src={project.image} alt={project.name} className="rounded-lg w-full h-48 object-cover mb-4" />
                    <h3 className="text-2xl font-bold mb-2">{project.name}</h3>
                    <p className="text-gray-400 mb-4">{project.technology}</p>
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="inline-block bg-linear-to-r from-green-400 to-blue-500 text-white px-4 py-2 rounded-full"> GitHub</a>
                </div>
            ))}
        </div>
      </div>
    </div>
  )
}

export default Projects