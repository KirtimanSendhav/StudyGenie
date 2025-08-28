package com.StudyGenie_ai.StudyGenie_ai.backend.dto;

import lombok.*;

import java.util.List;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class QuizDto {
    private Long id;
    private String title;
    private String difficulty;
    public Boolean isCorrect;
    private List<QuizQuestionDto> questions;
}
