package com.StudyGenie_ai.StudyGenie_ai.backend.dto;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class QuizOptionDto {
    private Long id;
    private String text;
    private boolean correct;
}
