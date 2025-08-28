package com.StudyGenie_ai.StudyGenie_ai.backend.dto;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class SummaryDto {
    private Long id;
    private String summaryMd;
}
