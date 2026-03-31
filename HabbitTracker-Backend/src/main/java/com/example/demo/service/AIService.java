package com.example.demo.service;

import com.example.demo.entity.Expense;
import com.example.demo.entity.Habit;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AIService {

    public String categorizeHabit(String habitName) {
        String name = habitName.toLowerCase();
        if (name.contains("smoke") || name.contains("drink") || name.contains("sugar") || name.contains("junk")) {
            return "Bad";
        } else if (name.contains("gym") || name.contains("workout") || name.contains("run") || name.contains("swim") || name.contains("exercise") || name.contains("water") || name.contains("meditate")) {
            return "Healthy";
        }
        return "Good"; // default positive fallback
    }

    public String generateInsight(List<Habit> habits, List<Expense> expenses) {
        long badHabitsCount = habits.stream().filter(h -> h.getCategory().equalsIgnoreCase("Bad")).count();
        long healthyHabitsCount = habits.stream().filter(h -> h.getCategory().equalsIgnoreCase("Healthy")).count();
        
        double totalExpense = expenses.stream().mapToDouble(Expense::getAmount).sum();
        
        StringBuilder insight = new StringBuilder();
        insight.append("AI Insight Summary: \n");
        insight.append("- You have ").append(healthyHabitsCount).append(" healthy habits and ").append(badHabitsCount).append(" bad habits.\n");
        insight.append("- Total expenses recorded: $").append(totalExpense).append(".\n");
        
        if (badHabitsCount > 0) {
            insight.append("Recommendation: Try reducing bad habits to improve overall lifestyle.\n");
        } else if (healthyHabitsCount > 2) {
            insight.append("Recommendation: You are doing great maintaining your healthy routines!\n");
        }
        
        if (totalExpense > 500) {
            insight.append("Financial Tip: Your expenses are adding up. Consider reviewing your top spending categories.\n");
        }
        
        return insight.toString();
    }
}
