package br.com.guardias.Model;
import jakarta.persistence.*;

// Tabela nucleos

@Entity
@Table(name = "nucleos")        
public class NucleosModel {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String nome;

    @Column(nullable = false)
    private String coordenadores;

    @Column(nullable = false)
    private String orientadores;

    @Column(columnDefinition = "TEXT")
    private String participantes;

    @Column(columnDefinition = "TEXT")
    private String endereco;

    @Column(columnDefinition = "TEXT")
    private String o_que_fazemos;

    @Column(columnDefinition = "TEXT")
    private String atividades;

    @Column(columnDefinition = "TEXT")
    private String nosso_impacto;

    @Column(nullable = false)
    private String url_imagem1;

    @Column(nullable = false)
    private String url_imagem2;

    @Column(nullable = false)
    private String url_imagem3;

    @Column(nullable = true)
    private String url_imagem4;

    public NucleosModel() {}

    public NucleosModel(Long id, String nome, String coordenadores, String orientadores, String participantes, String endereco, String o_que_fazemos, String atividades, String nosso_impacto, String url_imagem1, String url_imagem2, String url_imagem3, String url_imagem4) {
        this.id = id;
        this.nome = nome;
        this.coordenadores = coordenadores;
        this.orientadores = orientadores;
        this.participantes = participantes;
        this.endereco = endereco;
        this.o_que_fazemos = o_que_fazemos;
        this.atividades = atividades;
        this.nosso_impacto = nosso_impacto;
        this.url_imagem1 = url_imagem1;
        this.url_imagem2 = url_imagem2;
        this.url_imagem3 = url_imagem3;
        this.url_imagem4 = url_imagem4;
    }

    public Long getId() {return id;}
    public void setId(Long id) {this.id = id;}

    public String getNome() {return nome;}
    public void setNome(String nome) {this.nome = nome;}

    public String getCoordenadores() {return coordenadores;}
    public void setCoordenadores(String coordenadores) {this.coordenadores = coordenadores;}

    public String getOrientadores() {return orientadores;}
    public void setOrientadores(String orientadores) {this.orientadores = orientadores;}

    public String getParticipantes() {return participantes;}
    public void setParticipantes(String participantes) {this.participantes = participantes;}

    public String getEndereco() {return endereco;}
    public void setEndereco(String endereco) {this.endereco = endereco;}

    public String getO_que_fazemos() {return o_que_fazemos;}
    public void setO_que_fazemos(String o_que_fazemos) {this.o_que_fazemos = o_que_fazemos;}

    public String getAtividades() {return atividades;}
    public void setAtividades(String atividades) {this.atividades = atividades;}

    public String getNosso_impacto() {return nosso_impacto;}
    public void setNosso_impacto(String nosso_impacto) {this.nosso_impacto = nosso_impacto;}

    public String getUrl_imagem1() {return url_imagem1;}
    public void setUrl_imagem1(String url_imagem1) {this.url_imagem1 = url_imagem1;}

    public String getUrl_imagem2() {return url_imagem2;}
    public void setUrl_imagem2(String url_imagem2) {this.url_imagem2 = url_imagem2;}

    public String getUrl_imagem3() {return url_imagem3;}
    public void setUrl_imagem3(String url_imagem3) {this.url_imagem3 = url_imagem3;}

    public String getUrl_imagem4() {return url_imagem4;}
    public void setUrl_imagem4(String url_imagem4) {this.url_imagem4 = url_imagem4;}


}
