        // Global variables
        let currentQuestionIndex = 0;
        let examQuestions = [];
        let userAnswers = [];
        let flaggedQuestions = [];
        let examStartTime;
        let examTimer;
        let timeRemaining = Config.EXAM_SETTINGS.TIME_LIMIT_SECONDS;

        // Question bank with all 80 questions covering Chapter 41 topics

        // Categories for results analysis
        const categories = {
            "Normal Anatomy & Physiology": "Anatomy & Physiology",
            "Normal Urine Characteristics": "Normal Characteristics", 
            "Abnormal Urination Patterns": "Abnormal Patterns",
            "Incontinence Types": "Incontinence",
            "Urinary Retention": "Retention",
            "UTI Prevention and Teaching": "UTI Prevention",
            "Catheterization": "Catheterization",
            "CAUTI Prevention": "CAUTI Prevention",
            "Lab Values": "Laboratory Values",
            "Specimen Collection": "Specimen Collection",
            "I&O Monitoring": "I&O Monitoring",
            "Privacy and Emotional Needs": "Privacy & Emotional",
            "Delegation": "Delegation",
            "Developmental Factors": "Developmental",
            "Bladder Retraining": "Bladder Retraining",
            "Kegel Exercises": "Pelvic Floor Exercises",
            "Clinical Prioritization": "Clinical Prioritization",
            "Medication Effects": "Medications",
            "Patient Teaching": "Patient Education",
            "Complex Clinical Scenarios": "Complex Scenarios",
            "Clinical Assessment": "Assessment",
            "Urinary Diversion": "Urinary Diversion",
            "Diagnostic Procedures": "Diagnostics",
            "Emergency Situations": "Emergency Care",
            "Nursing Interventions": "Interventions",
            "Medication Management": "Medication Mgmt",
            "Infection Control": "Infection Control",
            "Fluid Balance": "Fluid Balance",
            "Patient Safety": "Safety",
            "Critical Thinking": "Critical Thinking",
            "Gerontological Nursing": "Gerontology",
            "Quality Improvement": "Quality Improvement",
            "Peritoneal Dialysis": "Peritoneal Dialysis",
            "Condom Catheter": "Condom Catheter",
            "Suprapubic Catheter": "Suprapubic Catheter",
            "Complications": "Complications",
            "Clinical Scenarios": "Clinical Scenarios",
            "Pharmacology": "Pharmacology",
            "Home Care": "Home Care",
            "Evidence-Based Practice": "Evidence-Based Practice",
            "Cultural Considerations": "Cultural Care",
            "Advanced Clinical Reasoning": "Advanced Reasoning",
            "Multisystem Effects": "Multisystem Effects",
            "Therapeutic Communication": "Communication",
            "Interdisciplinary Care": "Interdisciplinary",
            "Legal and Ethical Issues": "Ethics & Legal",
            "Comprehensive Care": "Comprehensive Care",
            "Emergency Response": "Emergency Response",
            "Technology and Innovation": "Technology",
            "Research and Outcomes": "Research & Outcomes",
            "Future Practice": "Future Practice"
        };

        // Initialize app
        document.addEventListener('DOMContentLoaded', function() {
            const savedTheme = localStorage.getItem('theme') || 'light';
            document.documentElement.setAttribute('data-theme', savedTheme);
            updateThemeIcon();
            
            // Auto-focus PIN input
            document.getElementById('pinInput').focus();
            
            // Allow Enter key for PIN entry
            document.getElementById('pinInput').addEventListener('keypress', function(e) {
                if (e.key === 'Enter') {
                    checkPin();
                }
            });
        });

        function checkPin() {
            const pinInput = document.getElementById('pinInput');
            const pinError = document.getElementById('pinError');
            
            if (pinInput.value === Config.CORRECT_PIN) {
                document.getElementById('pinScreen').classList.add('hidden');
                document.getElementById('mainMenu').classList.remove('hidden');
                pinError.classList.add('hidden');
            } else {
                pinError.classList.remove('hidden');
                pinInput.value = '';
                pinInput.focus();
            }
        }

        function toggleTheme() {
            const currentTheme = document.documentElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            document.documentElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
            updateThemeIcon();
        }

        function updateThemeIcon() {
            const themeButtons = document.querySelectorAll('.theme-toggle');
            const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
            themeButtons.forEach(btn => {
                btn.textContent = isDark ? '☀️' : '🌙';
            });
        }

        function startExam() {
            // Randomly select 50 questions from the pool of 80
            const shuffled = [...allQuestions].sort(() => 0.5 - Math.random());
            examQuestions = shuffled.slice(0, 50);
            
            // Reset exam state
            currentQuestionIndex = 0;
            userAnswers = new Array(50).fill(null);
            flaggedQuestions = [];
            timeRemaining = Config.EXAM_SETTINGS.TIME_LIMIT_SECONDS;
            examStartTime = Date.now();
            
            // Hide menu, show exam
            document.getElementById('mainMenu').classList.add('hidden');
            document.getElementById('examScreen').classList.remove('hidden');
            
            // Start timer only if enabled
            if (Config.EXAM_SETTINGS.SHOW_TIMER !== false) {
                startTimer();
            }
            
            // Load first question
            loadQuestion();
        }

        function startTimer() {
            examTimer = setInterval(() => {
                timeRemaining--;
                updateTimerDisplay();
                
                if (timeRemaining <= 0) {
                    clearInterval(examTimer);
                    submitExam();
                }
            }, 1000);
        }

        function updateTimerDisplay() {
            const minutes = Math.floor(timeRemaining / 60);
            const seconds = timeRemaining % 60;
            const timeString = `${minutes}:${seconds.toString().padStart(2, '0')}`;
            document.getElementById('timerDisplay').textContent = timeString;
            
            // Update progress bar
            const totalTime = Config.EXAM_SETTINGS.TIME_LIMIT_SECONDS;
            const progress = (timeRemaining / totalTime) * 100;
            document.getElementById('timerFill').style.width = progress + '%';
        }

        function loadQuestion() {
            const question = examQuestions[currentQuestionIndex];
            
            // Update question number
            document.getElementById('questionNumber').textContent = `Question ${currentQuestionIndex + 1} of 50`;
            document.getElementById('progressInfo').textContent = `Question ${currentQuestionIndex + 1} of 50`;
            
            // Update flagged count
            document.getElementById('flaggedCount').textContent = flaggedQuestions.length;
            
            // Update flag button
            const flagBtn = document.getElementById('flagBtn');
            if (flaggedQuestions.includes(currentQuestionIndex)) {
                flagBtn.classList.add('flagged');
            } else {
                flagBtn.classList.remove('flagged');
            }
            
            // Show/hide SATA instructions
            const sataInstructions = document.getElementById('sataInstructions');
            if (question.type === 'select-all') {
                sataInstructions.classList.remove('hidden');
            } else {
                sataInstructions.classList.add('hidden');
            }
            
            // Load question text
            document.getElementById('questionText').textContent = question.question;
            
            // Load options
            const optionsList = document.getElementById('optionsList');
            optionsList.innerHTML = '';
            
            question.options.forEach((option, index) => {
                const li = document.createElement('li');
                li.className = 'option';
                if (question.type === 'select-all') {
                    li.classList.add('sata-option');
                }
                
                const isSelected = question.type === 'select-all' ? 
                    userAnswers[currentQuestionIndex]?.includes(index) :
                    userAnswers[currentQuestionIndex] === index;
                
                if (isSelected) {
                    li.classList.add('selected');
                }
                
                const inputType = question.type === 'select-all' ? 'checkbox' : 'radio';
                
                li.innerHTML = `
                    <label>
                        <input type="${inputType}" name="question${currentQuestionIndex}" value="${index}" ${isSelected ? 'checked' : ''}>
                        ${option}
                    </label>
                `;
                
                // Add event listener
                li.querySelector('input').addEventListener('change', handleAnswerSelect);
                
                optionsList.appendChild(li);
            });
            
            // Update Next button text
            const nextBtn = document.getElementById('nextBtn');
            if (currentQuestionIndex === 49) {
                nextBtn.textContent = 'Review & Submit';
            } else {
                nextBtn.textContent = 'Next Question';
            }
        }

        function handleAnswerSelect(event) {
            const question = examQuestions[currentQuestionIndex];
            const selectedValue = parseInt(event.target.value);
            
            if (question.type === 'select-all') {
                if (!userAnswers[currentQuestionIndex]) {
                    userAnswers[currentQuestionIndex] = [];
                }
                
                if (event.target.checked) {
                    if (!userAnswers[currentQuestionIndex].includes(selectedValue)) {
                        userAnswers[currentQuestionIndex].push(selectedValue);
                    }
                } else {
                    userAnswers[currentQuestionIndex] = userAnswers[currentQuestionIndex].filter(val => val !== selectedValue);
                    if (userAnswers[currentQuestionIndex].length === 0) {
                        userAnswers[currentQuestionIndex] = null;
                    }
                }
            } else {
                userAnswers[currentQuestionIndex] = selectedValue;
            }
            
            // Update visual selection
            const options = document.querySelectorAll(`input[name="question${currentQuestionIndex}"]`);
            options.forEach(option => {
                option.closest('.option').classList.toggle('selected', option.checked);
            });
        }

        function toggleFlag() {
            const flagBtn = document.getElementById('flagBtn');
            
            if (flaggedQuestions.includes(currentQuestionIndex)) {
                flaggedQuestions = flaggedQuestions.filter(q => q !== currentQuestionIndex);
                flagBtn.classList.remove('flagged');
            } else {
                flaggedQuestions.push(currentQuestionIndex);
                flagBtn.classList.add('flagged');
            }
            
            document.getElementById('flaggedCount').textContent = flaggedQuestions.length;
        }

        function nextQuestion() {
            if (currentQuestionIndex < 49) {
                currentQuestionIndex++;
                loadQuestion();
            } else {
                showReviewScreen();
            }
        }

        function showReviewScreen() {
            if (flaggedQuestions.length === 0) {
                submitExam();
                return;
            }
            
            document.getElementById('examScreen').classList.add('hidden');
            document.getElementById('reviewScreen').classList.remove('hidden');
            
            const flaggedDiv = document.getElementById('flaggedQuestions');
            flaggedDiv.innerHTML = `<p>You have flagged ${flaggedQuestions.length} questions for review:</p>`;
            
            flaggedQuestions.forEach((questionIndex, index) => {
                const question = examQuestions[questionIndex];
                const div = document.createElement('div');
                div.style.cssText = 'margin: 1rem 0; padding: 1rem; border-left: 3px solid var(--warning-color); background: var(--warning-color)10;';
                
                const answered = userAnswers[questionIndex] !== null ? '✓ Answered' : '⚠ Not Answered';
                div.innerHTML = `
                    <strong>Question ${questionIndex + 1}: ${answered}</strong><br>
                    ${question.question.substring(0, 100)}...
                `;
                
                flaggedDiv.appendChild(div);
            });
        }

        function backToExam() {
            document.getElementById('reviewScreen').classList.add('hidden');
            document.getElementById('examScreen').classList.remove('hidden');
        }

        function submitExam() {
            clearInterval(examTimer);
            
            // Calculate results
            const results = calculateResults();
            
            // Save results to localStorage
            const examResult = {
                date: new Date().toLocaleDateString(),
                score: results.score,
                correct: results.correct,
                total: results.total,
                timeUsed: formatTime(Config.EXAM_SETTINGS.TIME_LIMIT_SECONDS - timeRemaining),
                categoryResults: results.categoryResults,
                questions: examQuestions.map((q, index) => ({
                    question: q.question,
                    userAnswer: userAnswers[index],
                    correctAnswer: q.correct,
                    isCorrect: results.correctAnswers[index],
                    rationale: q.rationale,
                    category: q.category
                }))
            };
            
            localStorage.setItem('lastExamResult', JSON.stringify(examResult));
            
            // Show results
            displayResults(results);
        }

        function calculateResults() {
            let correct = 0;
            let total = examQuestions.length;
            let correctAnswers = new Array(total);
            let categoryStats = {};
            
            examQuestions.forEach((question, index) => {
                let isCorrect = false;
                
                if (question.type === 'select-all') {
                    const userAnswer = userAnswers[index] || [];
                    const correctAnswer = question.correct;
                    
                    isCorrect = userAnswer.length === correctAnswer.length &&
                               correctAnswer.every(val => userAnswer.includes(val));
                } else {
                    isCorrect = userAnswers[index] === question.correct;
                }
                
                correctAnswers[index] = isCorrect;
                if (isCorrect) correct++;
                
                // Category statistics
                const category = categories[question.category] || question.category;
                if (!categoryStats[category]) {
                    categoryStats[category] = { correct: 0, total: 0 };
                }
                categoryStats[category].total++;
                if (isCorrect) categoryStats[category].correct++;
            });
            
            const score = Math.round((correct / total) * 100);
            
            return {
                score,
                correct,
                total,
                correctAnswers,
                categoryResults: categoryStats
            };
        }

        function displayResults(results) {
            document.getElementById('examScreen').classList.add('hidden');
            document.getElementById('reviewScreen').classList.add('hidden');
            document.getElementById('resultsScreen').classList.remove('hidden');
            
            // Overall score
            const scoreDisplay = document.getElementById('overallScore');
            const scoreLabel = document.getElementById('scoreLabel');
            
            scoreDisplay.textContent = results.score + '%';
            
            if (results.score >= 90) {
                scoreDisplay.className = 'score-display score-excellent';
                scoreLabel.textContent = 'Excellent Performance!';
            } else if (results.score >= 80) {
                scoreDisplay.className = 'score-display score-good';
                scoreLabel.textContent = 'Good Performance!';
            } else if (results.score >= 70) {
                scoreDisplay.className = 'score-display score-fair';
                scoreLabel.textContent = 'Fair Performance';
            } else {
                scoreDisplay.className = 'score-display score-poor';
                scoreLabel.textContent = 'Needs Improvement';
            }
            
            // Statistics
            document.getElementById('correctCount').textContent = results.correct;
            document.getElementById('incorrectCount').textContent = results.total - results.correct;
            document.getElementById('timeUsed').textContent = formatTime(Config.EXAM_SETTINGS.TIME_LIMIT_SECONDS - timeRemaining);
            document.getElementById('percentile').textContent = calculatePercentile(results.score) + '%';
            
            // Category results
            displayCategoryResults(results.categoryResults);
        }

        function displayCategoryResults(categoryResults) {
            const container = document.getElementById('categoryResults');
            container.innerHTML = '';
            
            Object.entries(categoryResults).forEach(([category, stats]) => {
                const percentage = Math.round((stats.correct / stats.total) * 100);
                const div = document.createElement('div');
                div.className = 'category-item';
                
                if (percentage >= 80) div.classList.add('excellent');
                else if (percentage >= 60) div.classList.add('good');
                else if (percentage >= 40) div.classList.add('fair');
                else div.classList.add('poor');
                
                div.innerHTML = `
                    <div class="category-name">${category}</div>
                    <div class="category-score">${stats.correct}/${stats.total} (${percentage}%)</div>
                `;
                
                container.appendChild(div);
            });
        }

        function calculatePercentile(score) {
            // Simple percentile calculation based on typical nursing exam performance
            if (score >= 95) return 95;
            if (score >= 90) return 85;
            if (score >= 85) return 75;
            if (score >= 80) return 65;
            if (score >= 75) return 50;
            if (score >= 70) return 35;
            if (score >= 65) return 25;
            return 15;
        }

        function formatTime(seconds) {
            const minutes = Math.floor(seconds / 60);
            const remainingSeconds = seconds % 60;
            return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
        }

        function showDetailedReview() {
            document.getElementById('resultsScreen').classList.add('hidden');
            document.getElementById('detailedReview').classList.remove('hidden');
            
            const container = document.getElementById('reviewQuestions');
            container.innerHTML = '';
            
            examQuestions.forEach((question, index) => {
                const div = document.createElement('div');
                const isCorrect = userAnswers[index] !== null && 
                    (question.type === 'select-all' ? 
                     JSON.stringify(userAnswers[index]?.sort()) === JSON.stringify(question.correct.sort()) :
                     userAnswers[index] === question.correct);
                
                div.className = `review-question ${isCorrect ? 'correct' : ''}`;
                
                let userAnswerText = 'No answer selected';
                if (userAnswers[index] !== null) {
                    if (question.type === 'select-all') {
                        userAnswerText = (userAnswers[index] || []).map(idx => question.options[idx]).join(', ');
                    } else {
                        userAnswerText = question.options[userAnswers[index]];
                    }
                }
                
                let correctAnswerText;
                if (question.type === 'select-all') {
                    correctAnswerText = question.correct.map(idx => question.options[idx]).join(', ');
                } else {
                    correctAnswerText = question.options[question.correct];
                }
                
                div.innerHTML = `
                    <h4>Question ${index + 1} - ${question.category}</h4>
                    <p><strong>Question:</strong> ${question.question}</p>
                    <div class="review-answer">
                        <div class="answer-label ${isCorrect ? 'answer-correct' : 'answer-incorrect'}">
                            Your Answer: ${userAnswerText}
                        </div>
                        <div class="answer-label answer-correct">
                            Correct Answer: ${correctAnswerText}
                        </div>
                        <div class="rationale">
                            <strong>Rationale:</strong> ${question.rationale}
                        </div>
                    </div>
                `;
                
                container.appendChild(div);
            });
        }

        function showResults() {
            const savedResult = localStorage.getItem('lastExamResult');
            if (!savedResult) {
                alert('No previous exam results found. Please take an exam first.');
                return;
            }
            
            const result = JSON.parse(savedResult);
            
            // Show results screen with saved data
            document.getElementById('mainMenu').classList.add('hidden');
            document.getElementById('resultsScreen').classList.remove('hidden');
            
            // Display saved results
            const scoreDisplay = document.getElementById('overallScore');
            scoreDisplay.textContent = result.score + '%';
            
            if (result.score >= 90) {
                scoreDisplay.className = 'score-display score-excellent';
                document.getElementById('scoreLabel').textContent = 'Excellent Performance!';
            } else if (result.score >= 80) {
                scoreDisplay.className = 'score-display score-good';
                document.getElementById('scoreLabel').textContent = 'Good Performance!';
            } else if (result.score >= 70) {
                scoreDisplay.className = 'score-display score-fair';
                document.getElementById('scoreLabel').textContent = 'Fair Performance';
            } else {
                scoreDisplay.className = 'score-display score-poor';
                document.getElementById('scoreLabel').textContent = 'Needs Improvement';
            }
            
            document.getElementById('correctCount').textContent = result.correct;
            document.getElementById('incorrectCount').textContent = result.total - result.correct;
            document.getElementById('timeUsed').textContent = result.timeUsed;
            document.getElementById('percentile').textContent = calculatePercentile(result.score) + '%';
            
            // Category results
            displaySavedCategoryResults(result.categoryResults);
        }

        function displaySavedCategoryResults(categoryResults) {
            const container = document.getElementById('categoryResults');
            container.innerHTML = '';
            
            Object.entries(categoryResults).forEach(([category, stats]) => {
                const percentage = Math.round((stats.correct / stats.total) * 100);
                const div = document.createElement('div');
                div.className = 'category-item';
                
                if (percentage >= 80) div.classList.add('excellent');
                else if (percentage >= 60) div.classList.add('good');
                else if (percentage >= 40) div.classList.add('fair');
                else div.classList.add('poor');
                
                div.innerHTML = `
                    <div class="category-name">${category}</div>
                    <div class="category-score">${stats.correct}/${stats.total} (${percentage}%)</div>
                `;
                
                container.appendChild(div);
            });
        }

        function showMainMenu() {
            // Hide all screens
            document.querySelectorAll('.container > div').forEach(div => {
                div.classList.add('hidden');
            });
            
            // Show main menu
            document.getElementById('mainMenu').classList.remove('hidden');
        }
