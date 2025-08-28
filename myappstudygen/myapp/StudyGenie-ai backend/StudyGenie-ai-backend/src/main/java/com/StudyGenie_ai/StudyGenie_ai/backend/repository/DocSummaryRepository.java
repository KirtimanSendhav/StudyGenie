package com.StudyGenie_ai.StudyGenie_ai.backend.repository;

import com.StudyGenie_ai.StudyGenie_ai.backend.Entity.DocSummary;
import com.StudyGenie_ai.StudyGenie_ai.backend.Entity.Document;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Arrays;
import java.util.List;
import java.util.Optional;

public interface DocSummaryRepository extends JpaRepository<DocSummary, Long> {
    List<DocSummary> findByDocument(Document document);

//    Optional<DocSummary> findByDocument_DocId(Long docId);
}
