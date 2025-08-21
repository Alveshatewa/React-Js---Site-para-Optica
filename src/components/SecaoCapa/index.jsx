import estilo from "./Capa.module.css";

export default function Capa(){

    return(

        <section className={estilo.container_principal}>

           <div className={estilo.container_conteudo}>

           <div className={estilo.conteudo_textual}>

                <p> Preços baixos em </p>

                <h1> Óculos de grau e de sol </h1>

                <p> Voce só encontra aqui </p>

            </div>

           </div>

           

        </section>
    )
}