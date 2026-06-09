package br.com.guardias.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import br.com.guardias.Model.NucleosModel;
@Repository
public interface NucleosRepository extends JpaRepository<NucleosModel, Long> {
}
