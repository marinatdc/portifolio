import React, { useState } from 'react'
import { BsFillSendFill } from "react-icons/bs";
import { MdEmail } from "react-icons/md";
import { IoLogoLinkedin } from "react-icons/io5";
import { FaGithub } from "react-icons/fa";
import { HiMapPin } from "react-icons/hi2";
import { ImSpinner2 } from "react-icons/im";
import { FaCheck } from "react-icons/fa";
import './contact.css'


const Contact = () => {

    const [status, setStatus] = useState("idle")


    const onSubmit = async (event) => {
        event.preventDefault()
        setStatus("Enviando...")

        try {
            const formData = new FormData(event.target)

            formData.append("access_key", "1388bd86-ff06-4ba8-87f3-f0d0e4d67c7c")

            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                body: formData
            })

            const data = await response.json()

            if (data.success) {
                setStatus("Enviado com sucesso")
                event.target.reset()

                setTimeout(() => {
                    setStatus("idle")
                }, 3000)
            } else {
                setStatus(data.message)
            }

        } catch (error) {
            console.log(error)
            setStatus("Erro ao enviar, tente novamente.")
        }
    }

    return (
        <div className='contact'>
            <div className='contactLeft'>
                <h2>Entre em contato</h2>

                <ul className='contacUl'>
                    <li>
                        <MdEmail /> marinaterradacosta@gmail.com
                    </li>

                    <li>
                        <IoLogoLinkedin /> <a href="https://www.linkedin.com/in/marina-terra-12a6b6254/" target="_blank"
                            rel="noopener noreferrer">Marina Terra</a>
                    </li>

                    <li>
                        <FaGithub /> <a href="https://github.com/marinatdc" target="_blank"
                            rel="noopener noreferrer">marinatdc</a>
                    </li>

                    <li>
                        <HiMapPin /> Porto Alegre, RS - Brasil
                    </li>
                </ul>
            </div>

            <div className='contactRight'>
                <form action="" className='contactForm' onSubmit={onSubmit}>

                    <div className='labCont'>
                        <label>Seu nome:</label>
                        <input type="text" name='name' placeholder='Seu nome' required />

                    </div>

                    <div className='labCont'>
                        <label>Email:</label>
                        <input type="email" name='email' placeholder='Seu email' required />


                    </div>

                    <div className='labCont'>
                        <label>Escreva sua mensagem aqui:</label>
                        <textarea name="message" rows="6" placeholder='Sua mensagem...' required></textarea>

                    </div>

                    <button
                        type='submit'
                        disabled={status === "Enviando..."}
                        className={`btn dark-btn ${status === "Enviado com sucesso" ? "success" : ""
                            }`}
                    >
                        {status === "Enviando..." ? (
                            <>
                                <ImSpinner2 className="spin" />
                                Enviando...
                            </>
                        ) : status === "Enviado com sucesso" ? (
                            <>
                                <FaCheck />
                                Enviado!
                            </>
                        ) : status.includes("Erro") ? (
                            "Erro ao enviar"
                        ) : (
                            <>
                                <BsFillSendFill />
                                Envie agora
                            </>
                        )}
                    </button>

                </form>
            </div>

        </div>
    )
}

export default Contact