import './Skills.css'
import UIDesign from '../../assets/ui-design.png'
import webDesign from '../../assets/website-design.png'
import AppDesign from '../../assets/app-design.png'


const Skills = () => {
    return (
        <>
            <section id='skills'>
                <span className='skillTitle'>What I Do</span>

                <span className='skillDesc'>
                    I am a passionate Frontend Developer focused on creating modern,
                    responsive, and user-friendly web applications using ReactJS,
                    JavaScript, HTML, and CSS. I enjoy building clean UI designs,
                    interactive websites, and smooth user experiences.
                </span>

                <div className='skillBars'>

                    <div className='skillBar'>
                        <img src={UIDesign} className='skillBarImg' alt="UI Design" />

                        <div className='skillBarText'>
                            <h2>UI/UX Design</h2>

                            <p>
                                Designing clean, attractive, and user-friendly interfaces
                                with a strong focus on user experience and responsive layouts.
                            </p>
                        </div>
                    </div>

                    <div className='skillBar'>
                        <img src={webDesign} className='skillBarImg' alt="Web Design" />

                        <div className='skillBarText'>
                            <h2>Website Development</h2>

                            <p>
                                Building responsive and dynamic websites using ReactJS,
                                JavaScript, HTML, CSS, and modern frontend technologies.
                            </p>
                        </div>
                    </div>

                    <div className='skillBar'>
                        <img src={AppDesign} className='skillBarImg' alt="App Design" />

                        <div className='skillBarText'>
                            <h2>App Development</h2>

                            <p>
                                Creating fast and scalable web applications with reusable
                                components, API integration, and optimized performance.
                            </p>
                        </div>
                    </div>

                </div>
            </section>
        </>
    )
}

export default Skills