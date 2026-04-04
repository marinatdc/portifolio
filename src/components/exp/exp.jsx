import { MdOutlineWork } from "react-icons/md";
import './exp.css'

const Exp = () => {
    return (
        <div className='color'>
            <div className='exp'>
                <h2><MdOutlineWork />Experiências</h2>
                <div className='container'>

                    <div className='expBlock'>
                        <h3 className='expTitle'>Auxilia Administratio /Marketing</h3>
                        <p className='aboutPara'>Criação e planejamento de conteúdos para redes sociais, gestão e impulsionamento de campanhas no Meta Ads. Análise de métricas para otimização de resultados. Produção e edição de imagens para catálogo, incluindo captação de fotos, além da organização e atualização de materiais e estratégias de marketing.</p>
                    </div>

                    <div className="line"></div>

                    <div className='expBlock'>
                        <h3 className='expTitle'>Desenvolvimento Front-End - PetGo</h3>
                        <p className='aboutPara'>Desenvolvimento de aplicativo mobile para transporte de pets, conectando tutores a motoristas. Atuação no front-end com React Native (Expo) e uso do Figma para criação de interfaces intuitivas, responsivas e com foco na experiência do usuário. Participação em trilha prática de UX/UI, aplicando boas práticas de design centrado no usuário.
                        </p>
                    </div>
                    <div className="line"></div>

                    <div className='expBlock'>
                        <h3 className='expTitle'>Estagiária de Suporte Técnico - Brigada Militar (CMTEC)</h3>
                        <p className='aboutPara'>Suporte técnico em hardware e software, com configuração e manutenção de sistemas, formatação de computadores e gerenciamento básico de domínio. Atuação na resolução de problemas, limpeza e preparação de máquinas, além de apoio a colaboradores em chamados de baixa complexidade (Suporte N1).
                        </p>
                    </div>
                </div>

            </div>
        </div>
    )
}
export default Exp