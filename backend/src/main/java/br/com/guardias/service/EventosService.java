package br.com.guardias.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import br.com.guardias.Model.EventosModel;
import br.com.guardias.repository.EventosRepository;
import java.util.List;

@Service
public class EventosService {
    
    @Autowired
    private EventosRepository eventosRepository;

    public List<EventosModel> listarEventos() {
        return eventosRepository.findAll();
    }

}
