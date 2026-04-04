import { MdOutlineComputer } from "react-icons/md";
import './habili.css'

const Habili = () => {
    return (
        <div className='habili'>
            <h2><MdOutlineComputer />Habilidades</h2>
            <div className='habiliBlocks'>
                <div className='block'>
                    <h3>Linguagens</h3>
                    <ul className='habiliUl'>
                        <li>HTML</li>
                        <li>CSS</li>
                        <li>JavaScript</li>
                        <li>Java</li>
                        <li>Python</li>
                        <li>SQL(MySQL)</li>
                    </ul>
                </div>
                
                <div className='block'>
                    <h3>Frameworks</h3>
                    <ul className='habiliUl'>
                        <li>React Native</li>
                        <li>Expo</li>
                        <li>Styled Components</li>
                    </ul>
                </div>

                <div className='block'>
                    <h3>Tecnologias</h3>
                    <ul className='habiliUl'>
                        <li>Git/Github</li>
                        <li>Figma</li>
                        <li>Adobe Photoshop / Ilustrator</li>
                        <li>UX / UI</li>
                    </ul>
                </div>
            </div>
        </div>
    )
}

export default Habili