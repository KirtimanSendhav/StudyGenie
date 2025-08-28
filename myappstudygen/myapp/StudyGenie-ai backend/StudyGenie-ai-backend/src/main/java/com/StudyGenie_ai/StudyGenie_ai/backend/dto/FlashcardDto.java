package com.StudyGenie_ai.StudyGenie_ai.backend.dto;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class FlashcardDto {
    private Long id;
    private String frontText;
    private String backText;
    private String source;

}
