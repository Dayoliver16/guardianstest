package br.com.guardias.Model;

import jakarta.persistence.*;

// Tabela Blog
@Entity
@Table(name = "post")
public class BlogModel {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(columnDefinition = "TEXT", nullable = false)
    private String titulo;

    @Column(columnDefinition = "TEXT")
    private String legenda;

    @Column(columnDefinition = "TEXT", nullable = false)
    private String texto;

    @Column(columnDefinition = "TEXT")
    private String id_imagem1;

    @Column(columnDefinition = "TEXT")
    private String id_imagem2;

    @Column(columnDefinition = "TEXT")
    private String id_video;

    @Column(nullable = false)
    private String autor;

    @Column(nullable = false)
    private String data_publicacao;

    @Column(nullable = false)
    private String categoria;

    @Column(columnDefinition = "TEXT", unique = true)
    private String slug_url;

    public BlogModel() {} 

    public BlogModel(Long id, String titulo, String legenda, String texto, String id_imagem1, String id_imagem2, String id_video, String autor, String data_publicacao, String categoria, String slug_url) {
        this.id = id;
        this.titulo = titulo;
        this.legenda = legenda;
        this.texto = texto;
        this.id_imagem1 = id_imagem1;
        this.id_imagem2 = id_imagem2;
        this.id_video = id_video;
        this.autor = autor;
        this.data_publicacao = data_publicacao;
        this.categoria = categoria;
        this.slug_url = slug_url;
    }

    public Long getId() {return id;}
    public void setId(Long id) {this.id = id;}

    public String getTitulo() {return titulo;}
    public void setTitulo(String titulo) {this.titulo = titulo;}

    public String getLegenda() {return legenda;}
    public void setLegenda(String legenda) {this.legenda = legenda;}

    public String getTexto() {return texto;}
    public void setTexto(String texto) {this.texto = texto;}

    public String getId_imagem1() {return id_imagem1;}
    public void setId_imagem1(String id_imagem1) {this.id_imagem1 = id_imagem1;}

    public String getId_imagem2() {return id_imagem2;}
    public void setId_imagem2(String id_imagem2) {this.id_imagem2 = id_imagem2;}

    public String getId_video() {return id_video;}
    public void setId_video(String id_video) {this.id_video = id_video;}

    public String getAutor() {return autor;}
    public void setAutor(String autor) {this.autor = autor;}

    public String getData_publicacao() {return data_publicacao;}
    public void setData_publicacao(String data_publicacao) {this.data_publicacao = data_publicacao;}

    public String getCategoria() {return categoria;}
    public void setCategoria(String categoria) {this.categoria = categoria;}

    public String getSlug_url() {return slug_url;}
    public void setSlug_url(String slug_url) {this.slug_url = slug_url;}


}
