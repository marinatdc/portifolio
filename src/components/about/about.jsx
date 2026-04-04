import { RiGraduationCapFill } from "react-icons/ri";
import { HiMapPin } from "react-icons/hi2";
import { MdCalendarMonth } from "react-icons/md";
import './about.css'

const About = () => {
    return (
        <div className='about'>
            <div className='aboutText'>
                <h2>Sobre mim</h2>

                <p>Aprendo muito na <strong>prática</strong>, <strong>testando</strong>, errando e buscando soluções por conta própria. Gosto de entender como as coisas funcionam e ir atrás até fazer sentido pra mim. No dia a dia, a <strong>organização</strong> com planejamento e listas me ajuda a  manter uma rotina equilibrada e produtiva. Tento evoluir sempre com consistência, mantendo o <strong>foco</strong> e a <strong>dedicação</strong> no que me proponho a fazer.</p>
            </div>

            <div className='formacao'>
                <h2> <RiGraduationCapFill /> Formação</h2>

                <div className='formacaoBlock'>
                    <h3 className='aboutH3'>Engenharia de Software</h3>
                    <div className="descr">
                        <span><HiMapPin /> Uniriter FAPA</span>
                        <span><MdCalendarMonth />Dez/2026</span>
                    </div>
                </div>

                <div className='formacaoBlock'>
                    <h3 className='aboutH3'>Foundations: Data, Data, Everywhere</h3>
                    <div className="descr">
                        <span><HiMapPin /> Coursera & Google</span>
                        <span><MdCalendarMonth />Jan/2026</span>
                    </div>
                </div>

                <div className='formacaoBlock'>
                    <h3 className='aboutH3'>Imersão Front-End</h3>
                    <div className="descr">
                        <span><HiMapPin /> Alura</span>
                        <span><MdCalendarMonth />Fev/2025</span>
                    </div>
                </div>
            </div>



        </div>
    )
}
export default About