package br.com.guardias.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;

import br.com.guardias.Model.EventosModel;
import br.com.guardias.repository.EventosRepository;
import br.com.guardias.Model.NucleosModel;
import br.com.guardias.repository.NucleosRepository;
import br.com.guardias.Model.GaleriaModel;
import br.com.guardias.repository.GaleriaRepository;
import br.com.guardias.Model.MaterialModel;
import br.com.guardias.repository.MaterialRepository;
import br.com.guardias.Model.BlogModel;
import br.com.guardias.repository.BlogRepository;
import br.com.guardias.Model.FeedbackModel;
import br.com.guardias.repository.FeedbackRepository;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;


@Controller
public class PaginaController {

    // Eventos
    @Autowired
    private EventosRepository eventosrepository;
    @GetMapping("/")
    public String index(Model model) {
        model.addAttribute("eventosInicial", eventosrepository.findAll());
        return "index";
    }
    
    @PostMapping("/adminEventos")
    @ResponseBody
    public String salvarEventos(@ModelAttribute EventosModel evento) {
        eventosrepository.save(evento);
        return "Evento salvo com sucesso!";
    }

    // Nucleos
    @Autowired
    private NucleosRepository Nucleosrepository;
    @GetMapping("/nucleos")
    public String nucleos(Model model) {
        model.addAttribute("nucleosLista", Nucleosrepository.findAll());  
        return "nucleos";
    }
    
    @PostMapping("/adminNucleos")
    @ResponseBody
    public String salvarNucleos(@ModelAttribute NucleosModel nucleos) {
        Nucleosrepository.save(nucleos);
        return "Núcleo salvo com sucesso!";
    }

    // Galeria
    @Autowired
    private GaleriaRepository GaleriaRepository;
    @Autowired
    private MaterialRepository MaterialRepository;
    @GetMapping("/galeria")
    public String galeria(Model model) {
        model.addAttribute("galeria", GaleriaRepository.findAll());
        model.addAttribute("materialDidatico", MaterialRepository.findAll());
        return "galeria";
    }

    @PostMapping("/adminGaleria")
    @ResponseBody
    public String salvarGaleria(@ModelAttribute GaleriaModel galeria) {
        GaleriaRepository.save(galeria);
        return "Imagem salva com sucesso!";
    }

    @PostMapping("/adminMaterial")
    @ResponseBody
    public String salvarMaterial(@ModelAttribute MaterialModel material) {
        MaterialRepository.save(material);
        return "Material didático salvo com sucesso!";
    }

    // Blog
    @Autowired
    private BlogRepository BlogRepository;
    @GetMapping("/blog")
    public String blog(Model model) {
        model.addAttribute("posts", BlogRepository.findAll());
        model.addAttribute("eventosInicial", eventosrepository.findAll());
        return "blog";
    }

    @PostMapping("/adminBlog")
    @ResponseBody
    public String salvarBlog(@ModelAttribute BlogModel blog) {
        BlogRepository.save(blog);
        return "Post feito com sucesso!";
    }

    // Feedback
    @Autowired
    private FeedbackRepository feedbackRepository;
    @GetMapping("/inscrevaseAdmin")
    public String inscrevase(Model model) {
        model.addAttribute("feedback", feedbackRepository.findAll());
        return "inscrevaseAdmin";
    }
    
    @PostMapping("/inscrevase")
    @ResponseBody
    public String salvarFeedback(@ModelAttribute FeedbackModel feedback) {
        feedbackRepository.save(feedback);
        return "Feedback enviado com sucesso!";
    }
}