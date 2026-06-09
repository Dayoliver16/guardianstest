import React from "react";
import { Link } from "react-router-dom";

function Home() {
    return (
        <main>
            <div className="container mt-5">
                <div data-bs-theme="dark">
                    <div id="meuCarrossel" className="carousel slide" data-bs-ride="carousel">
                        <div className="carousel-indicators">
                            <button type="button" data-bs-target="#meuCarrossel" data-bs-slide-to="0" className="active" aria-current="true" aria-label="Slide 1"></button>
                            <button type="button" data-bs-target="#meuCarrossel" data-bs-slide-to="1" aria-label="Slide 2"></button>
                            <button type="button" data-bs-target="#meuCarrossel" data-bs-slide-to="2" aria-label="Slide 3"></button>
                            <button type="button" data-bs-target="#meuCarrossel" data-bs-slide-to="3" aria-label="Slide 4"></button>
                        </div>
                        
                        <div className="carousel-inner">
                            <div className="carousel-item active">
                                <Link to="/sobrenos" title="Mais informações" className="link-banner">
                                    <img src="https://res.cloudinary.com/dsmdvutr3/image/upload/v1780344658/meninas_3_uc1feo.png" className="d-block w-100" alt="Sobre o projeto" />
                                    <div className="carousel-caption d-none d-md-block">
                                        <h5>Conheça o Projeto</h5>
                                        <p>Saiba mais sobre o projeto que transforma comunidades por <br /> meio da educação ambiental e da pesquisa científica.</p>
                                    </div>
                                </Link>
                            </div>
                            <div className="carousel-item">
                                <Link to="/blog" title="Notícias e Eventos" className="link-banner">
                                    <img src="https://res.cloudinary.com/dsmdvutr3/image/upload/v1780344657/GuardiasSeminario_cnhloc.png" className="d-block w-100" alt="Notícias e Eventos" />
                                    <div className="carousel-caption d-none d-md-block">
                                        <h5>Notícias e Eventos</h5>
                                        <p>Visite nosso blog, saiba mais sobre eventos e fique por <br /> dentro das pesquisas, ações e iniciativas do projeto.</p>
                                    </div>
                                </Link>
                            </div>
                            <div className="carousel-item">
                                <Link to="/inscreva-se" title="Inscreva-se" className="link-banner">
                                    <img src="https://res.cloudinary.com/dsmdvutr3/image/upload/v1780344655/guardias_x62ud9.jpg" className="d-block w-100" alt="Inscreva-se" />
                                    <div className="carousel-caption d-none d-md-block">
                                        <h5>Junte-se ao projeto!</h5>
                                        <p>Saiba mais sobre como fazer parte do projeto!</p>
                                    </div>
                                </Link>
                            </div>
                            <div className="carousel-item">
                                <Link to="/eventos" title="Agenda de Eventos" className="link-banner">
                                    <img src="https://res.cloudinary.com/dsmdvutr3/image/upload/v1780344656/fundoeventos_ey0mqu.png" className="d-block w-100" alt="Agenda de Eventos" />
                                    <div id="slide-eventos" className="carousel-caption d-none d-md-block">
                                        <h5>Próximos Eventos</h5>
                                        <div className="lista-eventos">
                                            <Link to="/evento1" className="link-evento">
                                                <div className="item-evento">
                                                    <span className="titulo-evento">Evento Comunica Ciência</span>
                                                    <span className="data-evento">12/08/2025</span>
                                                </div>
                                            </Link>
                                            <Link to="/evento2" className="link-evento">
                                                <div className="item-evento">
                                                    <span className="titulo-evento">1º Mostra de Pesquisa e Extensão: Guardiãs</span>
                                                    <span className="data-evento">02/09/2025</span>
                                                </div>
                                            </Link>
                                            <Link to="/evento3" className="link-evento">
                                                <div className="item-evento">
                                                    <span className="titulo-evento">Encontro Aberto</span>
                                                    <span className="data-evento">11/02/2026</span>
                                                </div>
                                            </Link>
                                        </div>
                                    </div>
                                </Link>
                            </div>
                        </div>
                        <button className="carousel-control-prev" type="button" data-bs-target="#meuCarrossel" data-bs-slide="prev">
                            <img src="https://res.cloudinary.com/dsmdvutr3/image/upload/v1780344658/setaesquerda_x7ttku.png" alt="Anterior" />
                            <span className="visually-hidden">Anterior</span>
                        </button>
                        <button className="carousel-control-next" type="button" data-bs-target="#meuCarrossel" data-bs-slide="next">
                            <img src="https://res.cloudinary.com/dsmdvutr3/image/upload/v1780344658/setadireita_qnnnu3.png" alt="Próximo" />
                            <span className="visually-hidden">Próximo</span>
                        </button>
                    </div>
                </div>
            </div>
            
            <section className="previa-projeto">
                <div className="sobre-projeto">
                    <div id="saiba-projeto">
                        <h1>SOBRE O PROJETO</h1>
                        <p>
                            O projeto Guardiãs das Águas promove educação ambiental, pesquisa científica e protagonismo feminino nas áreas de saneamento e recursos hídricos.
                            Conheça a iniciativa e descubra como nossas ações contribuem para comunidades mais sustentáveis.
                        </p>
                        <Link to="/sobre">
                            <button>Saiba mais...</button>
                        </Link>
                    </div>
                    <video muted autoPlay controls playsInline>
                        <source src="https://res.cloudinary.com/do75nqcax/video/upload/q_auto/f_auto/v1780335012/videoplayback_y3prco.mp4" type="video/mp4" />
                        Seu navegador não suporta vídeo
                    </video>
                </div>
            </section>

            <section className="previa-nucleos">
                <div className="texto">
                    <h1>NÚCLEOS REGIONAIS</h1>
                    <p>
                        O projeto está presente nas regiões Norte, Nordeste, Centro-Oeste, Sudeste e Sul do Brasil.
                        Encontre o núcleo mais próximo de você e conheça nossas ações!
                    </p>
                </div>
                <div className="carrossel-nucleos">
                    <input type="radio" name="nucleo-radio" id="nucleo1" />
                    <input type="radio" name="nucleo-radio" id="nucleo2" />
                    <input type="radio" name="nucleo-radio" id="nucleo3" />
                    <div className="nucleos-conjunto">
                        <div className="nucleos-trio">
                            <Link to="/minas-gerais" className="nucleo-card">
                                <img src="https://res.cloudinary.com/dsmdvutr3/image/upload/v1780344656/map-am_zafo41.png" alt="Núcleos AM" title="Núcleos Amazonas" />
                                <div className="sigla">AM</div>
                            </Link>
                            <Link to="/ceara" className="nucleo-card">
                                <img src="https://res.cloudinary.com/dsmdvutr3/image/upload/v1780344656/map-ce_aerafm.png" alt="Núcleos CE" title="Núcleos Ceará" />
                                <div className="sigla">CE</div>
                            </Link>
                            <Link to="/mato-grosso" className="nucleo-card">
                                <img src="https://res.cloudinary.com/dsmdvutr3/image/upload/v1780344657/map-mt_nyrmsk.png" alt="Núcleos MT" title="Núcleos Mato Grosso" />
                                <div className="sigla">MT</div>
                            </Link>
                        </div>
                        <div className="nucleos-trio">
                            <Link to="/minas-gerais" className="nucleo-card">
                                <img src="https://res.cloudinary.com/dsmdvutr3/image/upload/v1780344656/map-mg_lxojb4.png" alt="Núcleos MG" title="Núcleos Minas Gerais" />
                                <div className="sigla">MG</div>
                            </Link>
                            <Link to="/parana" className="nucleo-card">
                                <img src="https://res.cloudinary.com/dsmdvutr3/image/upload/v1780344657/map-pr_ijbqi8.png" alt="Núcleos PR" title="Núcleos Paraná" />
                                <div className="sigla">PR</div>
                            </Link>
                            <Link to="/pernambuco" className="nucleo-card">
                                <img src="https://res.cloudinary.com/dsmdvutr3/image/upload/v1780344657/map-pe_wrs44x.png" alt="Núcleos PE" title="Núcleos Pernambuco" />
                                <div className="sigla">PE</div>
                            </Link>
                        </div>
                    </div>
                    <div className="navegacao-nucleos">
                        <label className="nucleo-nav" htmlFor="nucleo1"></label>
                        <label className="nucleo-nav" htmlFor="nucleo2"></label>
                        <label className="nucleo-nav" htmlFor="nucleo3"></label>
                    </div>
                    <div className="setas-nucleos">
                        <label htmlFor="nucleo1" className="seta seta-esquerda">
                            <img src="https://res.cloudinary.com/dsmdvutr3/image/upload/v1780344659/setaroxae_xulg8i.png" alt="Seta Esquerda" />
                        </label>
                        <label htmlFor="nucleo2" className="seta seta-direita">
                            <img src="https://res.cloudinary.com/dsmdvutr3/image/upload/v1780344659/setaroxad_ykxw7j.png" alt="Seta Direita" />
                        </label>
                    </div>
                </div>
            </section>

            <section className="facasuaparte">
                <div className="linhaverde">
                    <h1>FAÇA A SUA PARTE!</h1>
                    <p>Acesse os contatos úteis oficiais para que você possa relatar crimes ambientais de forma segura e anônima.</p>
                    <Link to="/contatos">
                        <button>Saiba mais...</button>
                    </Link>
                </div>
                <img src="https://res.cloudinary.com/dsmdvutr3/image/upload/v1780344659/CartoonAgua_ymzn43.png" alt="Imagem Água" />
            </section>
        </main>
    );
}

export default Home;