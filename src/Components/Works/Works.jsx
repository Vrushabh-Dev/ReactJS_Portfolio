import "./Works.css";
import portfolio1 from '../../assets/portfolio-1.png'
import portfolio2 from '../../assets/portfolio-2.png'
import portfolio3 from '../../assets/portfolio-3.png'
import portfolio4 from '../../assets/portfolio-4.png'
import portfolio5 from '../../assets/portfolio-5.png'
import portfolio6 from '../../assets/portfolio-6.png'


const Works = () => {
  return (
    <>
      <section id="works">

        <h2 className="worksTitle">My Portfolio</h2>

        <span className="worksDesc">
          Here are some of my recent frontend development projects built using
          ReactJS, JavaScript, HTML, CSS, and modern web technologies. These
          projects showcase responsive design, clean UI, reusable components,
          and interactive user experiences.
        </span>

        <div className="worksImgs">

            <img 
              src={portfolio1} 
              className="worksImg" 
              alt="E-commerce Website" 
            />

            <img 
              src={portfolio2} 
              className="worksImg" 
              alt="Portfolio Website" 
            />

            <img 
              src={portfolio3} 
              className="worksImg" 
              alt="Dashboard UI" 
            />

            <img 
              src={portfolio4} 
              className="worksImg" 
              alt="React Web App" 
            />

            <img 
              src={portfolio5} 
              className="worksImg" 
              alt="Landing Page Design" 
            />

            <img 
              src={portfolio6} 
              className="worksImg" 
              alt="Modern UI Project" 
            />

        </div>
        <button className="worksBtn">See More</button>

      </section>
    </>
  );
};

export default Works;