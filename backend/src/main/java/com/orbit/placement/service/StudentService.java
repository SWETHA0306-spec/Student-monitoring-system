package com.orbit.placement.service;

import com.orbit.placement.model.Student;
import org.springframework.stereotype.Service;

import java.util.Arrays;
import java.util.List;

@Service
public class StudentService {
    private final List<Student> students = Arrays.asList(
        new Student(1, "Olivia Chen", "olivia.chen@northstar.edu", "Computer Science", 2027, 96, 91, 87, 8, "lilac"),
        new Student(2, "Ethan Williams", "ethan.williams@northstar.edu", "Business Analytics", 2027, 88, 78, 71, 5, "mint"),
        new Student(3, "Sofia Patel", "sofia.patel@northstar.edu", "Computer Science", 2027, 63, 42, 44, 2, "peach"),
        new Student(4, "Noah Kim", "noah.kim@northstar.edu", "Data Science", 2027, 91, 86, 79, 6, "sky"),
        new Student(5, "Ava Rodriguez", "ava.rodriguez@northstar.edu", "Business Analytics", 2027, 72, 58, 61, 3, "rose")
    );

    public List<Student> findAll() {
        return students;
    }
}
