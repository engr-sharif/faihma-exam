// Configuration settings for Galen Ch41 Urinary Elimination Practice Exam

const Config = {
    // Authentication
    CORRECT_PIN: "0214",
    
    // App metadata
    APP_NAME: "Galen Ch41 Urinary Elimination Practice Exam",
    VERSION: "2.0.0",
    EXAM_CHAPTER: "Ch41",
    EXAM_TOPIC: "Urinary Elimination",
    
    // Exam settings
    EXAM_SETTINGS: {
        TIME_LIMIT_MINUTES: 75,
        TIME_LIMIT_SECONDS: 75 * 60,
        SHOW_TIMER: false,
        QUESTION_COUNT: 50,
        TOTAL_QUESTIONS_AVAILABLE: null, // Will be set from allQuestions.length
        PASSING_SCORE: 75,
        WARNING_TIME_MINUTES: 15, // Show warning when 15 minutes left
        WARNING_TIME_SECONDS: 15 * 60
    },
    
    // Performance thresholds
    PERFORMANCE_THRESHOLDS: {
        EXCELLENT: 85,
        GOOD: 75,
        PASSING: 65,
        NEEDS_IMPROVEMENT: 50
    },
    
    // Study recommendations based on score
    SCORE_FEEDBACK: {
        85: 75, // 85+ score = 75% mastery
        75: 50, // 75-84 score = 50% mastery  
        65: 25, // 65-74 score = 25% mastery
        0: 0    // <65 score = 0% mastery
    },
    
    // UI settings
    UI_SETTINGS: {
        AUTO_ADVANCE_DELAY: 1000,
        ANIMATION_DURATION: 300,
        REVIEW_SCROLL_DELAY: 100
    },
    
    // Storage keys
    STORAGE_KEYS: {
        EXAM_PROGRESS: 'galenCh41ExamProgress',
        SETTINGS: 'galenCh41ExamSettings',
        RESULTS_HISTORY: 'galenCh41ResultsHistory'
    },
    
    // Question categories for analysis
    QUESTION_CATEGORIES: [
        "Normal Anatomy & Physiology",
        "Normal Urine Characteristics", 
        "Abnormal Urination Patterns",
        "Urinary Incontinence",
        "Urinary Retention",
        "Catheter Care",
        "Diagnostic Tests",
        "Nursing Interventions",
        "Patient Education"
    ]
};

// Initialize total questions count when questions are loaded
function initializeConfig() {
    if (typeof allQuestions !== 'undefined') {
        Config.EXAM_SETTINGS.TOTAL_QUESTIONS_AVAILABLE = allQuestions.length;
    }
}

// Validation function for config
function validateConfig() {
    const warnings = [];
    
    if (!Config.CORRECT_PIN || Config.CORRECT_PIN.length !== 4) {
        warnings.push('PIN must be exactly 4 characters');
    }
    
    if (!Config.EXAM_SETTINGS.TIME_LIMIT_MINUTES || Config.EXAM_SETTINGS.TIME_LIMIT_MINUTES <= 0) {
        warnings.push('Time limit must be positive');
    }
    
    if (!Config.EXAM_SETTINGS.QUESTION_COUNT || Config.EXAM_SETTINGS.QUESTION_COUNT <= 0) {
        warnings.push('Question count must be positive');
    }
    
    if (Config.EXAM_SETTINGS.TIME_LIMIT_SECONDS !== Config.EXAM_SETTINGS.TIME_LIMIT_MINUTES * 60) {
        warnings.push('Time limit seconds does not match minutes');
    }
    
    if (warnings.length > 0) {
        console.warn('Config validation warnings:');
        warnings.forEach(warning => console.warn('⚠️', warning));
    }
    
    return warnings.length === 0;
}

// Initialize and validate config on load
if (typeof document !== 'undefined') {
    document.addEventListener('DOMContentLoaded', () => {
        initializeConfig();
        validateConfig();
    });
}