package com.orbit.placement.controller;

import com.orbit.placement.model.Student;
import com.orbit.placement.service.StudentService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/dashboard")
public class DashboardController {
    private final StudentService studentService;

    public DashboardController(StudentService studentService) {
        this.studentService = studentService;
    }

    @GetMapping("/summary")
    public Map<String, Object> getSummary() {
        List<Student> students = studentService.findAll();
        long readyCount = students.stream().filter(student -> "Ready".equals(student.getStatus())).count();
        long attentionCount = students.stream().filter(student -> "Needs attention".equals(student.getStatus())).count();
        int applications = students.stream().mapToInt(Student::getApplicationsSent).sum();
        int readyPercentage = students.isEmpty() ? 0 : (int) Math.round(readyCount * 100.0 / students.size());
        String insight = attentionCount == 0
            ? "Everyone is on track. Keep encouraging students to complete their profile and apply."
            : attentionCount + " student" + (attentionCount == 1 ? " needs" : "s need")
                + " a check-in. Readiness is weighted by attendance, skills progress, and assessment results.";

        Map<String, Object> summary = new LinkedHashMap<>();
        summary.put("totalStudents", students.size());
        summary.put("readyStudents", readyCount);
        summary.put("readyPercentage", readyPercentage);
        summary.put("needsAttention", attentionCount);
        summary.put("applicationsSent", applications);
        summary.put("topInsight", insight);
        return summary;
    }
}
