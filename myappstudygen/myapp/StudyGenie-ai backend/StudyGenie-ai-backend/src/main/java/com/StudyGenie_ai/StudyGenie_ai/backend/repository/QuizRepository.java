package com.StudyGenie_ai.StudyGenie_ai.backend.repository;

import com.StudyGenie_ai.StudyGenie_ai.backend.Entity.Document;
import com.StudyGenie_ai.StudyGenie_ai.backend.Entity.quiz.Quiz;
import com.StudyGenie_ai.StudyGenie_ai.backend.Entity.quiz.QuizOption;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface QuizRepository extends JpaRepository<Quiz, Long> {
    List<Quiz> findByDocument(Document document);

}

