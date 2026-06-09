package br.com.guardias.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import br.com.guardias.Model.GaleriaModel;

@Repository
public interface GaleriaRepository extends JpaRepository<GaleriaModel, Long> {
}
