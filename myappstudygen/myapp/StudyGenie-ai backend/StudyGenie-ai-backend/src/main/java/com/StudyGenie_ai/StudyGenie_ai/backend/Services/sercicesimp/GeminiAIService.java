package com.StudyGenie_ai.StudyGenie_ai.backend.Services.sercicesimp;

import com.StudyGenie_ai.StudyGenie_ai.backend.Entity.quiz.QuizOption;
import com.StudyGenie_ai.StudyGenie_ai.backend.Entity.quiz.QuizQuestion;
import com.google.api.client.util.Value;
import lombok.AllArgsConstructor;
import lombok.NoArgsConstructor;
import lombok.RequiredArgsConstructor;
import org.springframework.ai.chat.client.ChatClient;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
@RequiredArgsConstructor // Generates constructor for final fields
public class GeminiAIService {

    @Autowired
    private final ChatClient chatClient; // Spring will inject this




    public String generateSummary(String content) {
        return chatClient.prompt()
                .user("Summarize this PDF text:\n" + content)
                .call()
                .content();
    }

    public String generateNotes(String content) {
        return chatClient.prompt()
                .user("Create short study notes from:\n" + content)
                .call()
                .content();
    }


    public String generateQuizText(String content) {
        return chatClient.prompt()
                .user("Make 5 quiz questions with answers from:\n" + content)
                .call()
                .content();
    }


    public List<QuizQuestion> generateQuizQuestions(String content) {
        List<QuizQuestion> questions = new ArrayList<>();

        QuizQuestion q1 = QuizQuestion.builder()
                .qtype("MCQ")
                .prompt("What is AI?")
                .explanation("AI stands for Artificial Intelligence")
                .position(1)
                .options(List.of(
                        QuizOption.builder().optionText("Artificial Intelligence").correct(true).build(),
                        QuizOption.builder().optionText("Another Option").correct(false).build()
                ))
                .build();

        QuizQuestion q2 = QuizQuestion.builder()
                .qtype("MCQ")
                .prompt("Which of the following is a programming language?")
                .explanation("Java is a programming language")
                .position(2)
                .options(List.of(
                        QuizOption.builder().optionText("Java").correct(true).build(),
                        QuizOption.builder().optionText("HTML").correct(false).build()
                ))
                .build();

        questions.add(q1);
        questions.add(q2);

        return questions;
    }

    public List<String[]> generateFlashcards(String content) {
        List<String[]> flashcards = new ArrayList<>();
        flashcards.add(new String[]{"What is AI?", "Artificial Intelligence"});
        flashcards.add(new String[]{"What does JVM stand for?", "Java Virtual Machine"});
        return flashcards;
    }


    @Async
    public void processDocumentAsync(String content) {
        String summary = generateSummary(content);
        String notes = generateNotes(content);
        List<QuizQuestion> quiz = generateQuizQuestions(content);
        List<String[]> flashcards = generateFlashcards(content);
        // Save these results to DB or further processing
    }
}
