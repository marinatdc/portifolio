import { ImGithub } from "react-icons/im";
import { FaLinkedin } from "react-icons/fa";
import { SiGmail } from "react-icons/si";
import './hero.css'

const Hero = () => {
    return (
        <div className='hero'>
            <div className='heroText'>
                <div className="waveContainer">
                    <h1 className="floatingTitle">
                        Marina <span>Terra</span>
                    </h1>
                </div>
                <h2 className='heroH2'>Desenvolvedor de Software</h2>
                <h3 className='heroH3'>Estudante de Engenharia de Software</h3>
            </div>
            <div className='heroLogos'>
                <a
                    className='logo'
                    href="https://www.linkedin.com/in/marina-terra-12a6b6254/"
                    target="_blank"
                    rel="noopener noreferrer"
                ><FaLinkedin /></a>

                <a
                    className='logo'
                    href="https://github.com/marinatdc"
                    target="_blank"
                    rel="noopener noreferrer"
                ><ImGithub /></a>

                <a
                    href="https://mail.google.com/mail/?view=cm&to=marinaterradacosta@gmail.com"
                    target="_blank"
                    className='logo'
                ><SiGmail /></a>
            </div>
        </div>
    )
}
export default Hero