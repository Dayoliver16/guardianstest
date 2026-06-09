package br.com.guardias.Model;

import jakarta.persistence.*;
import java.sql.Timestamp;

// Tabela feedback

@Entity
@Table(name = "feedback")
public class FeedbackModel {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String nome;

    @Column(columnDefinition = "TEXT", nullable = false)
    private String email;

    @Column(nullable = false)
    private String uf;

    @Column(nullable = false)
    private String cidade;
    
    @Column(columnDefinition = "TEXT", nullable = false)
    private String texto;

    @Column(nullable = false)
    private Timestamp data_criacao;

    public FeedbackModel() {}

    public FeedbackModel(Long id, String nome, String email, String uf, String cidade, String texto, Timestamp data_criacao) {
        this.id = id;
        this.nome = nome;
        this.email = email;
        this.uf = uf;
        this.cidade = cidade;
        this.texto = texto;
        this.data_criacao = data_criacao;
    }

    public Long getId() {return id;}
    public void setId(Long id) {this.id = id;}

    public String getNome() {return nome;}
    public void setNome(String nome) {this.nome = nome;}

    public String getEmail() {return email;}
    public void setEmail(String email) {this.email = email;}

    public String getUf() {return uf;}
    public void setUf(String uf) {this.uf = uf;}

    public String getCidade() {return cidade;}
    public void setCidade(String cidade) {this.cidade = cidade;}

    public String getTexto() {return texto;}
    public void setTexto(String texto) {this.texto = texto;}

    public Timestamp getData_criacao() {return data_criacao;}
    public void setData_criacao(Timestamp data_criacao) {this.data_criacao = data_criacao;}


}
