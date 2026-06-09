package br.com.guardias.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import br.com.guardias.Model.BlogModel;
@Repository
public interface BlogRepository extends JpaRepository<BlogModel, Long> {
}
