import './Intro.css'
import bg from '../../assets/image.png'
import { Link } from 'react-scroll';
import btnImg from '../../assets/hireme.png'

const Intro = () => {
    return (
        <>
            <section id='intro'>
                <div className="introContent">
                    <span className='hello'>Hello,</span>
                    <span className='introText'>I'm <span className='introName'>Vrushabh</span><br />Website Designer</span>
                    <p className='introPara'>I am skilled and passionate web designer with experiance in creating <br /> visually appelling and user-friendly website.</p>
                    <Link><button className='btn'><img src={btnImg} alt="Hire me" className='btnImg' />Hire Me</button></Link>
                </div>
                <img src={bg} className='bg' alt="bg" />
            </section>
        </>
    )
}

export default Intro;