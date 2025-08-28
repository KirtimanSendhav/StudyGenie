//package com.StudyGenie_ai.StudyGenie_ai.backend.Config;
//
//import com.google.api.client.util.Value;
//import org.springframework.ai.chat.client.ChatClient;
//import org.springframework.context.annotation.Bean;
//import org.springframework.context.annotation.Configuration;
//
//@Configuration
//public class OpenAIConfig {
//
//    @Value("${openAi.api.key}") // your OpenAI/Gemini API key
//    private String apiKey;
//
//    @Bean
//    public ChatClient chatClient() {
//        return ChatClient.builder()
//                .apiKey(apiKey)
//                .build();
//    }
//}
