package br.com.guardias;


import br.com.guardias.repository.EventosRepository;
import org.junit.jupiter.api.Test;
import org.mockito.Mockito;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.security.test.context.support.WithMockUser;
import java.util.Collections;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;


@SpringBootTest
@AutoConfigureMockMvc // Habilita o MockMvc para simular requisições HTTP
@WithMockUser
public class EventoIntegrationTest {
    
    @Autowired
    private MockMvc mockMvc;

    @MockitoBean
    private EventosRepository eventosRepository;

    @Test
    public void deveRetornarStatus200AoBuscarEvento() throws Exception {

        Mockito.when(eventosRepository.findAll())
                .thenReturn(Collections.emptyList());

        mockMvc.perform(get("/"))
                .andExpect(status().isOk());
    }
    
}
