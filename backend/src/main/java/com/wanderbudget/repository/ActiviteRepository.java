package com.wanderbudget.repository;

import com.wanderbudget.model.Activite;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ActiviteRepository extends JpaRepository<Activite, Long> {
    List<Activite> findByVoyageIdOrderByJourAsc(Long voyageId);
}

