package com.StudyGenie_ai.StudyGenie_ai.backend.Services.sercicesimp;

import com.StudyGenie_ai.StudyGenie_ai.backend.Entity.*;
import com.StudyGenie_ai.StudyGenie_ai.backend.Entity.quiz.*;
import com.StudyGenie_ai.StudyGenie_ai.backend.dto.*;
import com.StudyGenie_ai.StudyGenie_ai.backend.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

import static com.StudyGenie_ai.StudyGenie_ai.backend.Entity.Flashcard.*;

@Service
@RequiredArgsConstructor
public class StudyService {

    private final NoteRepository noteRepository;
    private final FlashcardRepository flashcardRepository;
    private final DocSummaryRepository docSummaryRepository;

    private final DocumentRepository documentRepository;
    @Autowired
    private final QuizRepository quizRepository;
    private final QuizQuestionRepository quizQuestionRepository;
    @Autowired
    private final QuizOptionRepository quizOptionRepository;

    private final GeminiAIService geminiAIService;

    // ------------------------ Create ------------------------

    public Note createNote(Long docId, String title, String body) {
        Document document = findDoc(docId);
        Note note = Note.builder()
                .user(document.getUser())
                .subject(document.getSubject())
                .document(document)
                .title(title)
                .bodyMd(body)
                .createdAt(LocalDateTime.now())
                .build();
        return noteRepository.save(note);
    }

    public Flashcard createFlashcard(Long docId, String front, String back, String source) {
        Document document = findDoc(docId);
        Flashcard flashcard = builder()
                .user(document.getUser())
                .subject(document.getSubject())
                .backText(String.valueOf(document))
                .frontText(front)
                .backText(back)
                .source(source)
                .createdAt(LocalDateTime.now())
                .build();
        return flashcardRepository.save(flashcard);
    }

    public DocSummary createSummary(Long docId, String summaryText) {
        Document document = findDoc(docId);
        DocSummary summary = DocSummary.builder()
                .document(document)
                .summaryMd(summaryText)
                .build();
        return docSummaryRepository.save(summary);
    }

    // ------------------------ Fetch ------------------------

    public List<NoteDto> getNotesByDoc(Long docId) {
        return noteRepository.findByDocument(findDoc(docId)).stream()
                .map(n -> NoteDto.builder()
                        .id(n.getNoteId())
                        .title(n.getTitle())
                        .bodyMd(n.getBodyMd())
                        .build())
                .collect(Collectors.toList());
    }

    public List<FlashcardDto> getFlashcardsByDoc(Long docId) {
        return flashcardRepository.findByDocument(findDoc(docId)).stream()
                .map(f -> FlashcardDto.builder()
                        .id(f.getFlashcardId())
                        .frontText(f.getFrontText())
                        .backText(f.getBackText())
                        .source(f.getSource())
                        .build())
                .collect(Collectors.toList());
    }

    public List<SummaryDto> getSummariesByDoc(Long docId) {
        return docSummaryRepository.findByDocument(findDoc(docId)).stream()
                .map(s -> SummaryDto.builder()
                        .id(s.getSummaryId())
                        .summaryMd(s.getSummaryMd())
                        .build())
                .collect(Collectors.toList());
    }


    public List<QuizDto> getQuizzesByDoc(Long docId) {
        return quizRepository.findByDocument(findDoc(docId)).stream()
                .map(q -> QuizDto.builder()
                        .id(q.getQuizId())
                        .title(q.getTitle())
                        .difficulty(q.getDifficulty())
                        .questions(q.getQuestion().stream()
                                .map(ques -> QuizQuestionDto.builder()
                                        .id(ques.getQuestionId())
                                        .questionText(ques.getQuestionText())
                                        .options(quizOptionRepository
                                                .findByQuestion_QuestionIdAndCorrectTrue(ques.getQuestionId())
                                                .stream()
                                                .map(opt -> QuizOptionDto.builder()
                                                        .id(opt.getOptionId())
                                                        .text(opt.getText())
                                                        .correct(opt.correct())
                                                        .build())
                                                .toList())
                                        .build())
                                .toList())
                        .build())
                .toList();
    }


    // ------------------------ Helper ------------------------
    private Document findDoc(Long docId) {
        return documentRepository.findById(docId)
                .orElseThrow(() -> new IllegalArgumentException("Document not found with id: " + docId));
    }
}
