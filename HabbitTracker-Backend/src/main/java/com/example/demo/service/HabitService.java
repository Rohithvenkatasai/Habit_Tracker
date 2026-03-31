package com.example.demo.service;

import com.example.demo.entity.Habit;
import com.example.demo.repository.HabitRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class HabitService {

    @Autowired
    private HabitRepository habitRepository;
    
    @Autowired
    private AIService aiService;

    public List<Habit> getHabitsByUserId(Long userId) {
        return habitRepository.findByUserId(userId);
    }

    public Habit createHabit(Habit habit) {
        // Simple AI categorization based on keywords
        String category = aiService.categorizeHabit(habit.getName());
        habit.setCategory(category);
        return habitRepository.save(habit);
    }

    public void deleteHabit(Long habitId) {
        habitRepository.deleteById(habitId);
    }
}
