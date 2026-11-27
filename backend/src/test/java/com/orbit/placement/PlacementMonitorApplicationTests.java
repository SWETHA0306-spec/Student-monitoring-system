package com.orbit.placement;

import com.orbit.placement.model.Student;
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertEquals;

class PlacementMonitorApplicationTests {
    @Test
    void readinessUsesWeightedInputsAndProvidesActionableStatus() {
        Student student = new Student(1, "Test Student", "test@example.edu", "Computer Science",
            2026, 60, 40, 50, 0, "sky");

        assertEquals(49, student.getReadinessScore());
        assertEquals("Needs attention", student.getStatus());
        assertEquals("Check in on attendance and agree on a support plan.", student.getRecommendation());
    }

    @Test
    void readinessIsCappedAndReadyStudentsGetPositiveStatus() {
        Student student = new Student(2, "Ready Student", "ready@example.edu", "Data Science",
            2026, 100, 100, 100, 4, "mint");

        assertEquals(100, student.getReadinessScore());
        assertEquals("Ready", student.getStatus());
    }
}
