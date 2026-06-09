package br.com.guardias.Model;

import jakarta.persistence.*;

// Tabela Galeria 

@Entity
@Table(name = "galeria")
public class GaleriaModel {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String grupo;

    @Column(nullable = false)
    private String url_imagem;

    @Column(nullable = false)
    private String data_atual;

    public GaleriaModel() {}

    public GaleriaModel(Long id, String grupo, String url_imagem, String data_atual) {
        this.id = id;
        this.grupo = grupo;
        this.url_imagem = url_imagem;
        this.data_atual = data_atual;
    }

    public Long getId() {return id;}
    public void setId(Long id) {this.id = id;}

    public String getGrupo() {return grupo;}
    public void setGrupo(String grupo) {this.grupo = grupo;}

    public String getUrl_imagem() {return url_imagem;}
    public void setUrl_imagem(String url_imagem) {this.url_imagem = url_imagem;}

    public String getData_atual() {return data_atual;}
    public void setData_atual(String data_atual) {this.data_atual = data_atual;}

    
}