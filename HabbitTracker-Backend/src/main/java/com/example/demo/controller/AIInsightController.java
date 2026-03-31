package com.example.demo.controller;

import com.example.demo.entity.Expense;
import com.example.demo.entity.Habit;
import com.example.demo.service.AIService;
import com.example.demo.service.ExpenseService;
import com.example.demo.service.HabitService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/ai")
public class AIInsightController {

    @Autowired
    private AIService aiService;

    @Autowired
    private HabitService habitService;

    @Autowired
    private ExpenseService expenseService;

    @GetMapping("/insights/{userId}")
    public ResponseEntity<Map<String, String>> getInsights(@PathVariable Long userId) {
        List<Habit> habits = habitService.getHabitsByUserId(userId);
        List<Expense> expenses = expenseService.getExpensesByUserId(userId);
        
        String insightText = aiService.generateInsight(habits, expenses);
        
        Map<String, String> response = new HashMap<>();
        response.put("insight", insightText);
        
        return ResponseEntity.ok(response);
    }
}
