import estilo from "./Produtos.module.css";
import Image from "next/image";
import OculosGrau from '../../../public/oculos01.png';
import OculosTransition from '../../../public/oculos02.png';
import OculosSol from '../../../public/oculos03.png';
import OculosInfantil from '../../../public/oculos04.png';

export default function Produtos(){

    return(

        <section id='produtos'  className={estilo.secao_produtos}>

            <div>

                <h3>Nossos produtos</h3>

                <p>Trabalhamos com óculos de grau, óculos de sol, lentes transition nos modelos masculino, feminino e infantil.</p>

                <p>Todos os nossos preços são acessíveis e contam com a melhor qualidade do mercado.</p>

                <div className={estilo.container_produtos}>

                <div className={estilo.box_produto}>

                    <h4>Óculos de grau</h4>

                    <Image src={OculosGrau} title='Óculos de grau' alt='4 óculos de grau de cores diferentes'/>

                    <p>R$ 500,00</p>

                </div>

                <div className={estilo.box_produto}>

                    <h4>Óculos transition</h4>

                    <Image src={OculosTransition} title='Óculos de grau' alt='4 óculos de grau de cores diferentes'/>

                    <p>R$ 750,00</p>

                </div>

                <div className={estilo.box_produto}>

                    <h4>Óculos de sol</h4>

                    <Image src={OculosSol} title='Óculos de grau' alt='4 óculos de grau de cores diferentes'/>

                    <p>R$ 700,00</p>

                </div>

                <div className={estilo.box_produto}>

                    <h4>Óculos infantil</h4>

                    <Image src={OculosInfantil} title='Óculos de grau' alt='4 óculos de grau de cores diferentes'/>
                    
                    <p>R$ 500,00</p>
                </div>

                </div>

                <p>Todos os nossos produtos incluem:</p>

                <ul>
                <li>Garantia de 1 ano</li>
                <li>Manutenção preventiva</li>
                <li>Descontos especiais na compra da segunda unidade</li>
                <li>Flexibilidade de pagamento</li>
                </ul>
            </div>
        </section>

    )
}