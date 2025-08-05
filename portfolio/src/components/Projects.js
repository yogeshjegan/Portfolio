import React from 'react'
import ProjectImg2 from '../assests/images/hydrotz.png';
import ProjectImg1 from '../assests/images/srisun.png';
export const Projects = () => {
    const config = {
        projects: [
            {
                name:'Srisun Traders',
                images: ProjectImg1,
                description: ' A static eCommerce website for herbal seeds and raw materials, built using HTML, CSS, Bootstrap, and PHP.',
                path: 'https://www.srisunexport.com/',
                githublink: ''
            }, {
                 name:'Hydrotz',
                images: ProjectImg2,
                description: 'A static eCommerce website for filtering water bottles and kitchen pipes, built using HTML, CSS, and Bootstrap. It redirects users to purchase products on eCommerce platforms like Amazon.',
                path: 'http://www.hydrozt.in/index.php',
                githublink: ''
            }, {
                 name:'',
                images: ProjectImg1,
                description: ' A Eccommerce website built by php ',
                path: '',
                githublink: ''
            }

        ]
    }
    return (
        <section className='flex flex-col py-10 md:py-20 px-1 justify-center bg-primary cursor-pointer' id='project'>
            <div className='w-full mb-3 px-10 py-5'>
                <div className='flex flex-col '>
                    <h1 className='text-black font-bold text-4xl border-b-4 border-[#DFB3AA] w-[130px] mb-2'>Project</h1>
                    <p className='text-balance'>Projects completed during my professional experience and continuous learning journey. </p>
                </div></div>

            <div className='w-full md:w-full'>
                <div className='flex  flex-col md:flex-row gap-5 px-10'>

                    {config.projects.map((project) => (

                        <div className='relative'>
                            <img src={project.images} className='h-[200px] w-[500px]' alt=''/>
                            <div className='project-desc'>
                                <p className='text-center text-black px-5 py-5'>{project.description}</p>
                                <a
                                    href={project.path}
                                    target='_blank'
                                    className='btn bg-blue-500 text-white px-4 py-2 rounded w-fit mx-auto block'
                                >
                                    View Project
                                </a>
                            </div>
                        </div>


                    ))}


                </div>
            </div>
        </section>
    )
}
