package com.orbit.placement.model;

public class Student {
    private final long id;
    private final String name;
    private final String email;
    private final String department;
    private final int graduationYear;
    private final int attendancePercentage;
    private final int skillsCompleted;
    private final int assessmentScore;
    private final int applicationsSent;
    private final int readinessScore;
    private final String status;
    private final String recommendation;
    private final String avatarColor;

    public Student(long id, String name, String email, String department, int graduationYear,
                   int attendancePercentage, int skillsCompleted, int assessmentScore,
                   int applicationsSent, String avatarColor) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.department = department;
        this.graduationYear = graduationYear;
        this.attendancePercentage = attendancePercentage;
        this.skillsCompleted = skillsCompleted;
        this.assessmentScore = assessmentScore;
        this.applicationsSent = applicationsSent;
        this.avatarColor = avatarColor;
        this.readinessScore = calculateReadiness(attendancePercentage, skillsCompleted, assessmentScore);
        this.status = readinessScore >= 75 ? "Ready" : readinessScore >= 50 ? "On track" : "Needs attention";
        this.recommendation = createRecommendation(attendancePercentage, skillsCompleted, assessmentScore);
    }

    private static int calculateReadiness(int attendance, int skills, int assessment) {
        return Math.min(100, Math.max(0, (int) Math.round(attendance * 0.25 + skills * 0.35 + assessment * 0.40)));
    }

    private static String createRecommendation(int attendance, int skills, int assessment) {
        if (attendance < 70) return "Check in on attendance and agree on a support plan.";
        if (skills < 50) return "Prioritize the next career-skills module.";
        if (assessment < 60) return "Schedule a practice assessment and review feedback.";
        return "Keep momentum with targeted applications and interview practice.";
    }

    public long getId() { return id; }
    public String getName() { return name; }
    public String getEmail() { return email; }
    public String getDepartment() { return department; }
    public int getGraduationYear() { return graduationYear; }
    public int getAttendancePercentage() { return attendancePercentage; }
    public int getSkillsCompleted() { return skillsCompleted; }
    public int getAssessmentScore() { return assessmentScore; }
    public int getApplicationsSent() { return applicationsSent; }
    public int getReadinessScore() { return readinessScore; }
    public String getStatus() { return status; }
    public String getRecommendation() { return recommendation; }
    public String getAvatarColor() { return avatarColor; }
}
