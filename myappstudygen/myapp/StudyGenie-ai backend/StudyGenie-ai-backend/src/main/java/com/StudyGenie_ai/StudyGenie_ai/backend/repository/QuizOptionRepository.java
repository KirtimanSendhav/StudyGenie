package com.StudyGenie_ai.StudyGenie_ai.backend.repository;

import com.StudyGenie_ai.StudyGenie_ai.backend.Entity.quiz.QuizOption;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Arrays;
import java.util.List;

public interface QuizOptionRepository extends JpaRepository<QuizOption, Long> {
//    List<String> findByQuestion_QuestionIdAndIsCorrectTrue(Long questionId);
List<QuizOption> findByQuestion_QuestionIdAndCorrectTrue(Long questionId);



//    Arrays findByQuestion_QuestionIdAndIsCorrectTrue(Long questionId);
}

