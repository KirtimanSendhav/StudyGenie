package com.StudyGenie_ai.StudyGenie_ai.backend.dto;

import lombok.*;

import java.util.List;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class QuizQuestionDto {
    private Long id;
    private String questionText;
    private List<QuizOptionDto> options;
}
