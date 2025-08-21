import estilo from "./Sobre.module.css";
import Image from 'next/image'
import loja from '../../../public/loja.png'
import atendimento from '../../../public/atendimento.png'

export default function Sobre(){

    return (

        <section id='sobre' className={estilo.secaoSobre}>
            <div className={estilo.containerSobre}>
                <h3>QUEM SOMOS NÓS?</h3>
                <p>Fundada em 2001, em Nova Iguaçu - Rio de Janeiro, a Óticas vida iniciou suas atividades focada no atendimento ao público de renda mais baixa, sempre com o objetivo de proporcionar ao cliente bom atendimento, qualidade e preço baixo. </p>

                <div className={estilo.boxCards}>
                <Image src={loja} alt="Imagem da loja" />

                <div className={estilo.card}>
                    <h4>Nossas Filiais</h4>
                    <p>Hoje temos mais de 20 filiais pelo Brasil e na América</p>
                </div>

                <div className={estilo.card}>
                    <h4>Atendimento flexível</h4>
                    <p>Nossa equipe possui é treinada para te atender</p>
                </div>

                <Image src={atendimento} alt="Imagem de atendimento da loja" />
                </div>
            </div>
        </section>
  ) 
   
}

