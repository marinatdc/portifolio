import { useEffect, useState } from 'react';
import { RiMenu3Line } from "react-icons/ri";
import { MdSunny } from "react-icons/md";
import { IoMoon } from "react-icons/io5";
import { Link } from 'react-scroll';
import './navBar.css'

const NavBar = ({ theme, setTheme }) => {

    //Rotate
    const [rotating, setRotating] = useState(false)

    //Tema dark
    const toggleMode = () => {
        setRotating(true)

        setTimeout(() => {
            setTheme(theme === 'light' ? 'dark' : 'light')
            setRotating(false)
        }, 200)
    }

    const [sticky, setSticky] = useState(false)

    //Troca de tema no ScrollY
    useEffect(() => {
        window.addEventListener('scroll', () => {
            window.scrollY > 50 ? setSticky(true) : setSticky(false)
        })
    }, [])

    //Media NavBar
    const [mobileMenu, setMobileMenu] = useState(false)

    const toggleMenu = () => {
        mobileMenu ? setMobileMenu(false) : setMobileMenu(true);
    }


    return (
        <nav className={`nav ${sticky ? 'navDark' : ''}`}>
            <ul className={`navUl ${mobileMenu ? '' : 'hide-mobile-menu'}`}
            >
                <li className='navLi'>
                    <Link to="hero" smooth={true} offset={0} duration={500}>Início</Link>
                </li>

                <li className='navLi'>
                    <Link to='about' smooth={true} offset={-130} duration={500}>Sobre</Link>
                </li>

                <li className='navLi'>
                    <Link to='exp' smooth={true} offset={-147} duration={500}>Experiências  </Link>
                </li>

                <li className='navLi'>
                    <Link to='habili' smooth={true} offset={-80} duration={500}>Habilidades</Link>
                </li>

                <li className='navLi' >
                    <Link to='contact' smooth={true} offset={-120} duration={500}>Contato</Link>
                </li>

                <li className='navLi'>
                    {theme === 'light' ? (
                        <IoMoon
                            className={`darkIcon ${rotating ? 'rotate' : ''}`}
                            onClick={toggleMode}
                        />
                    ) : (
                        <MdSunny
                            className={`darkIcon ${rotating ? 'rotate' : ''}`}
                            onClick={toggleMode}
                        />
                    )}
                </li>
            </ul>
            <RiMenu3Line className='menuIcon' onClick={toggleMenu} />
        </nav>
    )
}
export default NavBar