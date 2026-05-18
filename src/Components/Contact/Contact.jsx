import './Contact.css'
import walmart from '../../assets/walmart.png';
import adobe from '../../assets/adobe.png';
import microsoft from '../../assets/microsoft.png';
import facebook from '../../assets/facebook.png';
import facebookIcon from '../../assets/facebook-icon.png'
import twitterIcon from '../../assets/twitter.png'
import youtubeIcon from '../../assets/youtube.png'
import instagramIcon from '../../assets/instagram.png'



const Contact = () => {
    return (
        <>
            <section id='contactPage'>

                <div id='clients'>

                    <h1 className='clientPageTitle'>My Clients</h1>

                    <p className='slientDesc'>
                        I have worked on modern and responsive web applications,
                        creating clean UI designs and interactive user experiences.
                        My goal is to deliver high-quality frontend solutions that
                        help businesses grow and improve their digital presence.
                    </p>

                </div>

                <div className='clientImgs'>

                    <img 
                        src={walmart} 
                        alt="Walmart" 
                        className='clientImg' 
                    />

                    <img 
                        src={adobe} 
                        alt="Adobe" 
                        className='clientImg' 
                    />

                    <img 
                        src={microsoft} 
                        alt="Microsoft" 
                        className='clientImg' 
                    />

                    <img 
                        src={facebook} 
                        alt="Facebook" 
                        className='clientImg' 
                    />

                </div>

                <div id='contact'>

                    <h1 className='contactPageTitle'>Contact Me</h1>

                    <span className='contactDesc'>
                        Please fill out the form below to discuss any work opportunities
                        or project collaborations.
                    </span>

                    <form className='contactForm'>

                        <input
                            type="text"
                            className='name'
                            placeholder='Your Name'
                        />

                        <input
                            type="email"
                            className='email'
                            placeholder='Your Email'
                        />

                        <textarea
                            className='msg'
                            rows="5"
                            placeholder='Your Message'
                        ></textarea>

                        <button type='submit' className='submitBtn'>
                            Submit
                        </button>
                        <div className='links'>
                            <img src={facebookIcon} alt="facebookIcon" className='link' />
                            <img src={twitterIcon} alt="twitterIcon" className='link' />
                            <img src={youtubeIcon} alt="youtubeIcon" className='link' />
                            <img src={instagramIcon} alt="instagramIcon" className='link' />
                        </div>

                    </form>

                </div>

            </section>
        </>
    )
}

export default Contact;