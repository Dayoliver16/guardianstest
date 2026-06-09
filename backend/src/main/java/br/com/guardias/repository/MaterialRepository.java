package br.com.guardias.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import br.com.guardias.Model.MaterialModel;
@Repository
public interface MaterialRepository extends JpaRepository<MaterialModel, Long> {
    
}
