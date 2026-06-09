package br.com.guardias.Model;

import jakarta.persistence.*;

// Material Didático

@Entity
@Table(name = "materialdidatico")
public class MaterialModel {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String titulo;

    @Column(columnDefinition = "TEXT")
    private String url_imagem;

    @Column(columnDefinition = "TEXT")
    private String fonte;

    @Column(nullable = false)
    private String data_publicacao;

    @Column(columnDefinition = "TEXT")
    private String link_download;

    public MaterialModel() {}

    public MaterialModel(Long id, String titulo, String url_imagem, String fonte, String data_publicacao, String link_download) {
        this.id = id;
        this.titulo = titulo;
        this.url_imagem = url_imagem;
        this.fonte = fonte;
        this.data_publicacao = data_publicacao;
        this.link_download = link_download;
    }

    public Long getId() {return id;}
    public void setId(Long id) {this.id = id;}

    public String getTitulo() {return titulo;}
    public void setTitulo(String titulo) {this.titulo = titulo;}

    public String getUrl_imagem() {return url_imagem;}
    public void setUrl_imagem(String url_imagem) {this.url_imagem = url_imagem;}

    public String getFonte() {return fonte;}
    public void setFonte(String fonte) {this.fonte = fonte;}

    public String getData_publicacao() {return data_publicacao;}
    public void setData_publicacao(String data_publicacao) {this.data_publicacao = data_publicacao;}

    public String getLink_download() {return link_download;}
    public void setLink_download(String link_download) {this.link_download = link_download;}


}
