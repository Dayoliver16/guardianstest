import React from "react";
import { Link } from "react-router-dom";

function Rodape() {
    return (
        <footer id="rodape">
            <section>
                <img src="https://res.cloudinary.com/dsmdvutr3/image/upload/v1780344657/logo-guardia-branco_rzweoh.png" alt="logo branca do grupo Guardiãs das Águas" />
                <nav>
                    <ul>
                        <h2>Núcleos Regionais</h2><hr />
                        <li><Link to="#">Minas Gerais</Link></li>
                        <li><Link to="#">Ceará</Link></li>
                        <li><Link to="#">Sergipe</Link></li>
                        <li><Link to="#">Pernambuco</Link></li>
                        <li><Link to="#">Mato Grosso</Link></li>
                        <li><Link to="#">Rio Grande do Sul</Link></li>
                    </ul>
                </nav>
                <nav>
                    <ul>
                        <h2>Contatos</h2><hr />
                        <li>
                            <img id="icon-rodape" src="https://res.cloudinary.com/dsmdvutr3/image/upload/v1780344656/instagram-branco_jlipdv.png" alt="icone branco do instagram" />
                            <a href="https://www.instagram.com/guardias.aguas?igsh=MWxxczNoejc0NzQ3bA%3D%3D">@leatox.ufus</a>
                        </li>
                        <li>
                            <img id="icon-rodape" src="https://res.cloudinary.com/dsmdvutr3/image/upload/v1780344659/youtube-branco_nieq3u.png" alt="icone branco do youtube" />
                            <a href="https://www.youtube.com/@leatoxufu4347">@guardias.aguas</a>
                        </li>
                        <li>
                            <img id="icon-rodape" src="https://res.cloudinary.com/dsmdvutr3/image/upload/v1780344655/email-branco_hcqmud.png" alt="icone branco de email" />
                            <a href="#">email.@gmail.com</a>
                        </li>
                        <li>
                            <img id="icon-rodape" src="https://res.cloudinary.com/dsmdvutr3/image/upload/v1780344658/megafone_pdpsmp.png" alt="icone branco de megafone" />
                            <a href="#">Telefones Úteis</a>
                        </li>
                    </ul>
                </nav>
            </section>
            <h4><img src="https://res.cloudinary.com/dsmdvutr3/image/upload/v1780344658/patrocinadores-branco_yv1uhc.png" alt="patrocinadores" /></h4>
            <h4 className="listra">© 2026 Guardiãs das Águas. Todos os direitos reservados.</h4>
        </footer>
    );
}

export default Rodape;