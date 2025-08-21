import React from "react";
import estilo from "./Topo.module.css";
import Image from "next/image";
import Link from "next/link";
import logo from '../../../public/logo.png';


export default function Topo(){

    return(

        <header className={estilo.container_topo}> 
           
           <div className='limitar-secao'>
                <Image src={logo} alt='imagem de um óculos à direita e o nome da ótica à esquerda' />

                <nav>
                    <Link href='#produtos'>PRODUTOS</Link>
                    <Link href='#sobre'>SOBRE</Link>
                    <Link href='#contato'>CONTATO</Link>
                </nav>
            </div>

        </header>
    )
}