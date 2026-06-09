import React from "react";
import { Link } from "react-router-dom";

function Menu() {
    return (
        <div>
            <div className="titulo-site">
                <img src="https://res.cloudinary.com/dsmdvutr3/image/upload/v1780344657/logo-guardias_lihqij.png" alt="logo do grupo Guardiãs das Águas" />
                <section>
                    <h1>GUARDIÃS DAS ÁGUAS</h1>
                    <h2>Meninas pelo saneamento</h2>
                </section>
            </div>
            <header>
                <div id="menu">
                    <img id="logo" src="https://res.cloudinary.com/dsmdvutr3/image/upload/v1780344657/logo-guardias_lihqij.png" alt="logo do grupo Guardiãs das Águas" />
                    <ul>
                        <li><Link className="pagina-atual" to="/">INÍCIO</Link></li>
                        <li><Link to="/sobrenos">SOBRE NÓS</Link></li>
                        <li><Link to="/nucleos">NÚCLEOS</Link></li>
                        <li><Link to="/galeria">GALERIA</Link></li>
                        <li><Link to="/blog">BLOG</Link></li>
                        <li><Link to="/inscreva-se">INSCREVA-SE</Link></li>
                    </ul>
                </div>
            </header>
        </div>
    );
}

export default Menu;