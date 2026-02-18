// Galen Ch41 Urinary Elimination Practice Exam Questions
// This file contains all the exam questions with categories and rationales


        const allQuestions = [
            // Normal Anatomy & Physiology
            {
                id: 1,
                category: "Normal Anatomy & Physiology",
                type: "multiple-choice",
                question: "A nurse is caring for a client who asks about normal kidney function. Which statement best explains the primary purpose of the nephrons?",
                options: [
                    "A. Filter blood and concentrate urine through three main processes",
                    "B. Store urine until the bladder signals the need to void",
                    "C. Transport urine from the kidneys to the bladder via peristalsis", 
                    "D. Control voluntary urination through sphincter muscle coordination"
                ],
                correct: 0,
                rationale: "Nephrons are the functional units of the kidney that filter blood through filtration, reabsorption, and secretion to form urine. Each kidney contains 210,000 to 2 million nephrons."
            },
            {
                id: 2,
                category: "Normal Anatomy & Physiology", 
                type: "multiple-choice",
                question: "A nursing student asks about the process of urine formation. Which sequence correctly describes the three main processes that occur in the nephrons?",
                options: [
                    "A. Secretion → Filtration → Reabsorption",
                    "B. Filtration → Reabsorption → Secretion",
                    "C. Reabsorption → Secretion → Filtration",
                    "D. Filtration → Secretion → Reabsorption"
                ],
                correct: 1,
                rationale: "Urine formation occurs through three sequential processes: 1) Filtration (in glomerulus), 2) Reabsorption (most filtrate returns to blood), 3) Secretion (waste and excess water remain as urine)."
            },

            // Normal Urine Characteristics
            {
                id: 3,
                category: "Normal Urine Characteristics",
                type: "multiple-choice",
                question: "A nurse is assessing a client's urinalysis results. Which specific gravity reading indicates normal urine concentration?",
                options: [
                    "A. 0.995",
                    "B. 1.015", 
                    "C. 1.045",
                    "D. 1.050"
                ],
                correct: 1,
                rationale: "Normal urine specific gravity ranges from 1.005 to 1.030. A reading of 1.015 falls within this normal range, indicating appropriate urine concentration."
            },
            {
                id: 4,
                category: "Normal Urine Characteristics",
                type: "multiple-choice",
                question: "A client asks the nurse about normal daily urine output. Which response by the nurse is most accurate?",
                options: [
                    "A. 'Normal adults produce about 1000 mL of urine per day.'",
                    "B. 'Normal adults produce approximately 1400 mL of urine per day.'",
                    "C. 'Normal adults should produce at least 2000 mL of urine per day.'",
                    "D. 'Normal urine output varies too much to establish a normal range.'"
                ],
                correct: 1,
                rationale: "Healthy adults eliminate approximately 1400 mL of urine per day, though this depends on fluid intake and losses through breathing and perspiration."
            },
            {
                id: 5,
                category: "Normal Urine Characteristics",
                type: "multiple-choice",
                question: "A nurse is monitoring a postoperative client's urine output. Which hourly output would require immediate notification of the provider?",
                options: [
                    "A. 65 mL/hr",
                    "B. 45 mL/hr", 
                    "C. 25 mL/hr",
                    "D. 35 mL/hr"
                ],
                correct: 2,
                rationale: "The minimum safe urine output is 30 mL/hr or 0.5 mL/kg/hr. Output less than 30 mL/hr indicates decreased renal perfusion and requires immediate provider notification."
            },

            // Abnormal Urination Patterns
            {
                id: 6,
                category: "Abnormal Urination Patterns",
                type: "multiple-choice",
                question: "A nurse is caring for a client who has produced only 75 mL of urine in the past 24 hours. Which condition should the nurse suspect?",
                options: [
                    "A. Oliguria",
                    "B. Anuria", 
                    "C. Polyuria",
                    "D. Nocturia"
                ],
                correct: 1,
                rationale: "Anuria is defined as failure of kidneys to produce urine, with less than 50-100 mL in 24 hours. This is a life-threatening emergency that can lead to acute kidney injury."
            },
            {
                id: 7,
                category: "Abnormal Urination Patterns",
                type: "multiple-choice",
                question: "A client with heart failure is producing 400 mL of urine per day. Which action should the nurse take FIRST?",
                options: [
                    "A. Encourage increased fluid intake to stimulate kidney function",
                    "B. Assess for dehydration and monitor vital signs closely",
                    "C. Document the finding as normal for a client with heart failure",
                    "D. Implement strict intake and output monitoring immediately"
                ],
                correct: 3,
                rationale: "Oliguria (<500 mL/day) requires strict I&O monitoring as the priority intervention. The client may have decreased cardiac output affecting renal perfusion, requiring careful fluid balance assessment."
            },
            {
                id: 8,
                category: "Abnormal Urination Patterns",
                type: "multiple-choice",
                question: "A nurse notes that a client with diabetes has been voiding 3200 mL per day. Which nursing diagnosis has the highest priority?",
                options: [
                    "A. Impaired Urinary Elimination",
                    "B. Risk for Deficient Fluid Volume",
                    "C. Disturbed Sleep Pattern", 
                    "D. Risk for Impaired Skin Integrity"
                ],
                correct: 1,
                rationale: "Polyuria (≥2500 mL/day) puts the client at high risk for dehydration and fluid volume deficit, especially in diabetic clients who may have poor glucose control causing osmotic diuresis."
            },

            // Incontinence Types
            {
                id: 9,
                category: "Incontinence Types",
                type: "multiple-choice",
                question: "A 45-year-old female client reports leaking urine when she coughs, sneezes, or lifts heavy objects. Which type of incontinence should the nurse suspect?",
                options: [
                    "A. Urge incontinence",
                    "B. Stress incontinence",
                    "C. Overflow incontinence", 
                    "D. Functional incontinence"
                ],
                correct: 1,
                rationale: "Stress incontinence occurs when increased intra-abdominal pressure (coughing, sneezing, laughing, exercise) causes urine leakage. This is common in women due to weakened pelvic floor muscles."
            },
            {
                id: 10,
                category: "Incontinence Types",
                type: "multiple-choice",
                question: "A client with Alzheimer's disease frequently has urinary accidents because he cannot remember where the bathroom is located. Which type of incontinence best describes this situation?",
                options: [
                    "A. Reflex incontinence",
                    "B. Urge incontinence",
                    "C. Functional incontinence",
                    "D. Total incontinence"
                ],
                correct: 2,
                rationale: "Functional incontinence occurs when the urinary system is normal but physical limitations or cognitive impairment prevent reaching the toilet in time."
            },
            {
                id: 11,
                category: "Incontinence Types",
                type: "multiple-choice",
                question: "A client with a spinal cord injury has automatic bladder emptying without awareness of the need to void. Which type of incontinence is this?",
                options: [
                    "A. Stress incontinence",
                    "B. Urge incontinence", 
                    "C. Reflex incontinence",
                    "D. Overflow incontinence"
                ],
                correct: 2,
                rationale: "Reflex incontinence occurs when there is no awareness of bladder filling or urge to void, resulting in automatic emptying. This is typically caused by neurologic disorders."
            },
            {
                id: 12,
                category: "Incontinence Types",
                type: "select-all",
                question: "A nurse is teaching a client about urge incontinence. Which characteristics should the nurse include in the teaching? Select all that apply.",
                options: [
                    "A. Strong sudden urge to urinate that cannot be suppressed",
                    "B. Leakage occurs with physical activities like coughing",
                    "C. Unable to reach toilet in time despite strong urge",
                    "D. Constant dribbling of urine throughout the day",
                    "E. May be associated with bladder irritants like caffeine",
                    "F. Occurs without awareness of bladder filling"
                ],
                correct: [0, 2, 4],
                rationale: "Urge incontinence is characterized by a strong, sudden urge to urinate with inability to reach the toilet in time. It may be triggered by bladder irritants like caffeine, alcohol, or spicy foods."
            },

            // Urinary Retention
            {
                id: 13,
                category: "Urinary Retention",
                type: "multiple-choice",
                question: "A postoperative client has not voided in 8 hours and reports lower abdominal pressure. Which intervention should the nurse perform FIRST?",
                options: [
                    "A. Insert a straight catheter immediately",
                    "B. Perform a bladder scan to assess residual volume", 
                    "C. Encourage increased fluid intake",
                    "D. Apply warm compresses to the lower abdomen"
                ],
                correct: 1,
                rationale: "A bladder scan should be performed first to assess for urinary retention before invasive procedures like catheterization. This follows the principle of least invasive intervention first."
            },
            {
                id: 14,
                category: "Urinary Retention",
                type: "select-all",
                question: "A nurse is assessing a client for acute urinary retention. Which findings would support this diagnosis? Select all that apply.",
                options: [
                    "A. Suprapubic distention and tenderness",
                    "B. Inability to void despite urge",
                    "C. Gradual onset over several weeks", 
                    "D. Severe discomfort and anxiety",
                    "E. Small frequent voidings with dribbling",
                    "F. Bladder scan showing >150 mL residual"
                ],
                correct: [0, 1, 3, 5],
                rationale: "Acute urinary retention presents with suprapubic distention, inability to void despite urge, severe discomfort, and significant residual volume. It's a medical emergency requiring immediate intervention."
            },
            {
                id: 15,
                category: "Urinary Retention",
                type: "multiple-choice",
                question: "A client taking opioid medications for chronic pain develops urinary retention. Which medication effect is responsible for this complication?",
                options: [
                    "A. Increased urine production leading to bladder overdistention",
                    "B. Decreased bladder contractility and increased sphincter tone",
                    "C. Direct toxic effects on kidney function and filtration",
                    "D. Increased bladder sensitivity causing frequent small voids"
                ],
                correct: 1,
                rationale: "Opioids and other anticholinergic medications decrease bladder muscle contractility and increase sphincter tone, leading to urinary retention. This is a common side effect requiring monitoring."
            },

            // UTI Prevention and Teaching
            {
                id: 16,
                category: "UTI Prevention and Teaching",
                type: "select-all",
                question: "A nurse is teaching a female client about UTI prevention. Which instructions should the nurse include? Select all that apply.",
                options: [
                    "A. Wipe from front to back after using the toilet",
                    "B. Drink at least 2-3 liters of fluid daily",
                    "C. Take bubble baths to keep the perineal area clean",
                    "D. Void immediately after sexual intercourse",
                    "E. Wear tight-fitting synthetic underwear for support", 
                    "F. Avoid delaying urination when feeling the urge"
                ],
                correct: [0, 1, 3, 5],
                rationale: "UTI prevention includes proper wiping technique, adequate fluid intake, post-coital voiding, and not delaying urination. Bubble baths and tight synthetic clothing should be avoided as they can increase infection risk."
            },
            {
                id: 17,
                category: "UTI Prevention and Teaching",
                type: "multiple-choice",
                question: "A client with recurrent UTIs asks about dietary modifications. Which beverage should the nurse recommend limiting?",
                options: [
                    "A. Water",
                    "B. Cranberry juice",
                    "C. Caffeinated beverages",
                    "D. Herbal tea"
                ],
                correct: 2,
                rationale: "Caffeine, alcohol, spicy foods, and acidic beverages can irritate the bladder and increase UTI risk. These should be limited, while increasing water and cranberry juice intake is beneficial."
            },
            {
                id: 18,
                category: "UTI Prevention and Teaching",
                type: "multiple-choice",
                question: "A client is prescribed antibiotics for a UTI and asks when symptoms will improve. Which response by the nurse is most appropriate?",
                options: [
                    "A. 'Symptoms should resolve within 24 hours of starting antibiotics.'",
                    "B. 'You should feel better in 1-2 days, but take the full course of antibiotics.'",
                    "C. 'It may take up to a week before you notice any improvement.'",
                    "D. 'Stop the antibiotics once your symptoms disappear completely.'"
                ],
                correct: 1,
                rationale: "UTI symptoms typically improve within 1-2 days of starting antibiotics, but the full course must be completed to prevent antibiotic resistance and ensure complete treatment of the infection."
            },

            // Catheterization
            {
                id: 19,
                category: "Catheterization",
                type: "multiple-choice",
                question: "A nurse is preparing to insert an indwelling urinary catheter in a female client. Which catheter size is most appropriate for an adult woman?",
                options: [
                    "A. 12 French",
                    "B. 14 French", 
                    "C. 18 French",
                    "D. 20 French"
                ],
                correct: 1,
                rationale: "For adult catheterization, 14-16 French is typically used for women and 16-18 French for men. Using the smallest appropriate catheter minimizes trauma and complications."
            },
            {
                id: 20,
                category: "Catheterization",
                type: "multiple-choice",
                question: "A client with an indwelling urinary catheter asks why the drainage bag must be kept below bladder level. Which explanation by the nurse is correct?",
                options: [
                    "A. 'This position increases urine flow rate and prevents retention.'",
                    "B. 'Keeping the bag low prevents backflow of urine into the bladder.'",
                    "C. 'This helps maintain sterility of the closed drainage system.'",
                    "D. 'Lower positioning reduces pressure on the catheter balloon.'"
                ],
                correct: 1,
                rationale: "The drainage bag must be kept below bladder level to prevent backflow of urine into the bladder, which could cause infection. Gravity drainage is essential for proper catheter function."
            },
            {
                id: 21,
                category: "Catheterization",
                type: "select-all",
                question: "A nurse is providing care for a client with an indwelling catheter. Which actions are appropriate for preventing catheter-associated UTI? Select all that apply.",
                options: [
                    "A. Empty the drainage bag when it is 2/3 full",
                    "B. Cleanse the urethral meatus twice daily with soap and water", 
                    "C. Disconnect the catheter from tubing daily for cleaning",
                    "D. Secure the catheter to prevent movement and trauma",
                    "E. Encourage fluid intake unless contraindicated",
                    "F. Remove the catheter as soon as medically appropriate"
                ],
                correct: [0, 1, 3, 4, 5],
                rationale: "CAUTI prevention includes maintaining closed system (never disconnect), regular meatal care, securing catheter, adequate fluids, and early removal. The drainage system should never be disconnected."
            },

            // CAUTI Prevention
            {
                id: 22,
                category: "CAUTI Prevention",
                type: "multiple-choice",
                question: "A charge nurse is reviewing CAUTI statistics with staff. Which statement about catheter-associated UTIs is most accurate?",
                options: [
                    "A. 'CAUTIs account for about 40% of healthcare-associated infections.'",
                    "B. 'Approximately 80% of UTIs in hospitalized patients are catheter-related.'", 
                    "C. 'CAUTIs only occur when catheters are in place longer than 30 days.'",
                    "D. 'Most CAUTIs are caused by improper insertion technique.'"
                ],
                correct: 1,
                rationale: "About 80% of UTIs in hospitalized patients are associated with urinary catheters. This makes CAUTI prevention a critical nursing priority."
            },
            {
                id: 23,
                category: "CAUTI Prevention",
                type: "multiple-choice",
                question: "A nurse notes that a client's indwelling catheter has been in place for 5 days. Which action demonstrates best practice for CAUTI prevention?",
                options: [
                    "A. Change the catheter immediately as it has exceeded safe duration",
                    "B. Assess daily whether the catheter is still medically necessary",
                    "C. Begin prophylactic antibiotics to prevent infection development",
                    "D. Increase frequency of catheter and tubing changes to every 3 days"
                ],
                correct: 1,
                rationale: "Daily assessment of catheter necessity is essential for CAUTI prevention. Catheters should be removed as soon as they are no longer medically necessary, regardless of how long they have been in place."
            },

            // Lab Values
            {
                id: 24,
                category: "Lab Values",
                type: "multiple-choice",
                question: "A nurse reviews lab results showing BUN 8 mg/dL and creatinine 0.8 mg/dL. Which interpretation is most appropriate?",
                options: [
                    "A. Both values are elevated, indicating kidney disease",
                    "B. BUN is low, suggesting possible malnutrition or overhydration", 
                    "C. Creatinine is elevated, indicating decreased kidney function",
                    "D. Both values are critically high, requiring immediate intervention"
                ],
                correct: 1,
                rationale: "Normal BUN is 10-20 mg/dL and creatinine for females is 0.5-1.1 mg/dL. A BUN of 8 mg/dL is below normal and may indicate malnutrition, low protein diet, or overhydration."
            },
            {
                id: 25,
                category: "Lab Values",
                type: "multiple-choice",
                question: "A client has a serum creatinine of 2.5 mg/dL (normal: M 0.6-1.2, F 0.5-1.1). Which action should the nurse prioritize?",
                options: [
                    "A. Encourage increased protein intake to improve muscle mass",
                    "B. Monitor for signs of fluid retention and electrolyte imbalance",
                    "C. Increase fluid intake to 3 liters per day to flush the kidneys", 
                    "D. Restrict all medications that are metabolized by the liver"
                ],
                correct: 1,
                rationale: "Elevated creatinine (>1.2-1.3 mg/dL) indicates decreased kidney function. The nurse should monitor for fluid retention, electrolyte imbalances, and medication toxicity, as the kidneys cannot adequately filter waste."
            },
            {
                id: 26,
                category: "Lab Values",
                type: "select-all",
                question: "A client's urinalysis shows specific gravity 1.035, protein 3+, and glucose 2+. Which conditions might the nurse suspect? Select all that apply.",
                options: [
                    "A. Dehydration",
                    "B. Diabetes mellitus", 
                    "C. Kidney disease",
                    "D. Overhydration",
                    "E. Urinary tract infection",
                    "F. Normal findings"
                ],
                correct: [0, 1, 2],
                rationale: "High specific gravity (>1.030) suggests dehydration. Glucose in urine suggests diabetes mellitus. Protein in urine suggests kidney disease. Normal urine should have no protein or glucose."
            },

            // Specimen Collection
            {
                id: 27,
                category: "Specimen Collection",
                type: "multiple-choice",
                question: "A nurse is teaching a female client how to collect a clean-catch urine specimen. Which instruction is most important?",
                options: [
                    "A. 'Collect the first urine of the morning for the most concentrated specimen.'",
                    "B. 'Clean from front to back, void a small amount, then collect midstream.'",
                    "C. 'Fill the container completely to ensure adequate sample volume.'",
                    "D. 'You may collect the specimen at any time convenient for you.'"
                ],
                correct: 1,
                rationale: "Clean-catch midstream technique requires cleaning front to back, voiding a small amount to clear contaminants, then collecting the midstream portion to minimize bacterial contamination."
            },
            {
                id: 28,
                category: "Specimen Collection",
                type: "multiple-choice",
                question: "A nurse is supervising collection of a 24-hour urine specimen. The client accidentally discards the 10 AM urine on the second day. Which action should the nurse take?",
                options: [
                    "A. Continue the collection and note the missed specimen in documentation",
                    "B. Restart the 24-hour collection period from the beginning",
                    "C. Collect an additional specimen 2 hours later to compensate",
                    "D. End the collection early and send the incomplete specimen to lab"
                ],
                correct: 1,
                rationale: "If any urine is lost during a 24-hour collection, the entire test must be restarted because the results will be inaccurate. All urine must be collected for the test to be valid."
            },
            {
                id: 29,
                category: "Specimen Collection",
                type: "select-all",
                question: "A nurse is collecting a 24-hour urine specimen for creatinine clearance. Which instructions are correct? Select all that apply.",
                options: [
                    "A. Discard the first morning void and note the start time",
                    "B. Keep the collection container on ice or refrigerated",
                    "C. Include the final morning void of the second day", 
                    "D. Send the container to lab immediately after each voiding",
                    "E. If a void is missed, extend the collection by 2 hours",
                    "F. Write the client's name and medical record number on container"
                ],
                correct: [0, 1, 2, 5],
                rationale: "24-hour urine collection: discard first void and note time, keep cold, collect ALL urine including final void next day, label properly. Missing any urine invalidates the test."
            },

            // I&O Monitoring
            {
                id: 30,
                category: "I&O Monitoring",
                type: "multiple-choice",
                question: "A client received 1000 mL normal saline and 300 mL bladder irrigation. The total output measured 1100 mL. What is the actual urine output?",
                options: [
                    "A. 1100 mL",
                    "B. 800 mL", 
                    "C. 1400 mL",
                    "D. 700 mL"
                ],
                correct: 1,
                rationale: "When bladder irrigation is used, subtract the irrigation amount from total output to determine actual urine output: 1100 mL total - 300 mL irrigation = 800 mL actual urine output."
            },
            {
                id: 31,
                category: "I&O Monitoring", 
                type: "select-all",
                question: "A nurse is calculating intake and output for a client. Which items should be included in the intake measurement? Select all that apply.",
                options: [
                    "A. IV maintenance fluids",
                    "B. Ice chips (record as half the volume)",
                    "C. Gelatin dessert consumed at room temperature",
                    "D. Solid food portions eaten",
                    "E. Blood products administered",
                    "F. Tube feeding formula"
                ],
                correct: [0, 1, 2, 4, 5],
                rationale: "Intake includes all fluids entering the body: IV fluids, ice chips (half volume), foods liquid at room temperature, blood products, and tube feedings. Solid food is documented as percentage eaten, not mL."
            },

            // Privacy and Emotional Needs  
            {
                id: 32,
                category: "Privacy and Emotional Needs",
                type: "multiple-choice",
                question: "A client appears embarrassed when discussing urinary incontinence. Which nursing approach is most therapeutic?",
                options: [
                    "A. 'Don't worry, this happens to everyone as they get older.'",
                    "B. 'I understand this is difficult to discuss. Many people experience incontinence.'",
                    "C. 'You shouldn't feel embarrassed about normal body functions.'",
                    "D. 'Let me get you some adult diapers to solve this problem.'"
                ],
                correct: 1,
                rationale: "Acknowledge the client's feelings while normalizing the condition. This approach shows empathy, reduces embarrassment, and opens communication for proper assessment and treatment planning."
            },
            {
                id: 33,
                category: "Privacy and Emotional Needs",
                type: "select-all",
                question: "A nurse is providing care for a client who needs assistance with toileting. Which actions promote dignity and privacy? Select all that apply.",
                options: [
                    "A. Close curtains and ensure door privacy during toileting",
                    "B. Allow adequate time without rushing the client",
                    "C. Engage in casual conversation during the process",
                    "D. Provide warm water for handwashing afterward", 
                    "E. Leave the room if safe to do so during voiding",
                    "F. Use medical terminology when discussing elimination"
                ],
                correct: [0, 1, 3, 4],
                rationale: "Privacy measures include closing curtains, allowing adequate time, providing hygiene supplies, and leaving when safe. Avoid unnecessary conversation during elimination and use terms the client understands."
            },

            // Delegation
            {
                id: 34,
                category: "Delegation",
                type: "multiple-choice",
                question: "A nurse is planning care for clients with urinary elimination needs. Which task is appropriate to delegate to unlicensed assistive personnel (UAP)?",
                options: [
                    "A. Inserting a straight catheter for post-void residual measurement",
                    "B. Teaching a client how to perform clean intermittent catheterization",
                    "C. Measuring and recording urine output from a drainage bag",
                    "D. Assessing a client's response to bladder training interventions"
                ],
                correct: 2,
                rationale: "UAP can measure and record urine output as this requires no clinical judgment. Catheter insertion, teaching, and assessment require nursing judgment and cannot be delegated to UAP."
            },
            {
                id: 35,
                category: "Delegation",
                type: "select-all", 
                question: "Which urinary elimination tasks can be safely delegated to UAP? Select all that apply.",
                options: [
                    "A. Emptying urinary drainage bags",
                    "B. Providing routine catheter care per facility protocol",
                    "C. Determining when to remove an indwelling catheter",
                    "D. Assisting clients to the bathroom or commode",
                    "E. Teaching proper perineal hygiene techniques",
                    "F. Documenting color, clarity, and amount of urine"
                ],
                correct: [0, 3, 5],
                rationale: "UAP can empty drainage bags, assist with toileting, and document objective observations like urine characteristics. Clinical decisions, assessment, and teaching require RN-level judgment."
            },

            // Developmental Factors
            {
                id: 36,
                category: "Developmental Factors",
                type: "multiple-choice",
                question: "A mother asks when her 4-year-old child should achieve nighttime bladder control. Which response by the nurse is most appropriate?",
                options: [
                    "A. 'Most children achieve nighttime control by age 3.'",
                    "B. 'Nighttime control usually develops between ages 4-5.'",
                    "C. 'Bedwetting is normal until about age 5, sometimes longer.'",
                    "D. 'You should consult a urologist if control isn't achieved by age 4.'"
                ],
                correct: 2,
                rationale: "Nocturnal enuresis (bedwetting) is normal until about age 5. Many children take longer to develop nighttime bladder control, and this varies significantly among children."
            },
            {
                id: 37,
                category: "Developmental Factors",
                type: "multiple-choice",
                question: "An 78-year-old client reports increased frequency and urgency of urination. Which age-related change contributes to these symptoms?",
                options: [
                    "A. Increased total body fluid volume with aging",
                    "B. Decreased kidney function and weakened bladder muscles",
                    "C. Enhanced ability to concentrate urine during sleep",
                    "D. Increased production of antidiuretic hormone"
                ],
                correct: 1,
                rationale: "Aging causes decreased kidney function, weakened bladder muscles, reduced bladder capacity, and changes in hormone production. These lead to frequency, urgency, and nocturia in older adults."
            },

            // Bladder Retraining
            {
                id: 38,
                category: "Bladder Retraining",
                type: "select-all",
                question: "A nurse is teaching a client about bladder retraining. Which instructions should be included? Select all that apply.",
                options: [
                    "A. Establish regular voiding schedule every 1-2 hours",
                    "B. Gradually increase intervals between scheduled voids",
                    "C. Stop all fluid intake after 1800 hours to prevent nighttime voiding",
                    "D. Take diuretic medications in the morning rather than evening",
                    "E. Avoid caffeinated beverages and alcohol",
                    "F. Perform Kegel exercises to strengthen pelvic floor muscles"
                ],
                correct: [0, 1, 3, 4, 5],
                rationale: "Bladder retraining includes scheduled voiding, gradual interval increases, morning diuretics, avoiding bladder irritants, and pelvic muscle exercises. Adequate fluids are still needed; just limit evening intake."
            },
            {
                id: 39,
                category: "Bladder Retraining",
                type: "multiple-choice",
                question: "A client beginning bladder training asks why they should avoid fluids after 1800 hours. Which explanation is most appropriate?",
                options: [
                    "A. 'This prevents dehydration during the day when you're more active.'",
                    "B. 'Limiting evening fluids helps reduce the need to void during sleep hours.'",
                    "C. 'Your kidneys work less efficiently in the evening and night.'",
                    "D. 'This prevents urinary tract infections that are more common at night.'"
                ],
                correct: 1,
                rationale: "Limiting fluid intake after 1800 hours (6 PM) helps reduce nocturia by decreasing urine production during sleep hours, while ensuring adequate daytime hydration."
            },

            // Kegel Exercises
            {
                id: 40,
                category: "Kegel Exercises", 
                type: "multiple-choice",
                question: "A nurse is teaching Kegel exercises to a client with stress incontinence. Which instruction is most important?",
                options: [
                    "A. 'Contract your buttock and thigh muscles as tightly as possible.'",
                    "B. 'Hold each contraction for 5-10 seconds, then relax for 5-10 seconds.'",
                    "C. 'Perform the exercises only when you feel the urge to urinate.'",
                    "D. 'You should see immediate improvement within the first week.'"
                ],
                correct: 1,
                rationale: "Proper Kegel exercise technique involves contracting pelvic floor muscles (not buttocks or thighs) and holding for 5-10 seconds, relaxing for 5-10 seconds, repeating 10-15 times, 3 times daily."
            },
            {
                id: 41,
                category: "Kegel Exercises",
                type: "multiple-choice",
                question: "A client asks how to identify the correct muscles for Kegel exercises. Which instruction should the nurse provide?",
                options: [
                    "A. 'Bear down as if having a bowel movement.'",
                    "B. 'Tighten your abdominal muscles while holding your breath.'",
                    "C. 'Contract the muscles you would use to stop urine flow midstream.'",
                    "D. 'Squeeze your buttock muscles together as tightly as possible.'"
                ],
                correct: 2,
                rationale: "The correct way to identify pelvic floor muscles is to contract the muscles used to stop urine flow midstream. However, clients should only do this once to identify the muscles, not routinely during voiding."
            },

            // Clinical Prioritization Questions
            {
                id: 42,
                category: "Clinical Prioritization",
                type: "multiple-choice",
                question: "A nurse is caring for four clients. Which client should receive priority attention?",
                options: [
                    "A. Client with stress incontinence asking about pelvic floor exercises",
                    "B. Client post-catheter removal who has not voided in 8 hours",
                    "C. Client with nocturia requesting a bedside commode",
                    "D. Client with chronic UTI asking about dietary modifications"
                ],
                correct: 1,
                rationale: "A client who has not voided for 8 hours post-catheter removal is at risk for acute urinary retention, which is a medical emergency requiring immediate assessment and possible intervention."
            },
            {
                id: 43,
                category: "Clinical Prioritization",
                type: "multiple-choice",
                question: "A client with an indwelling catheter develops fever, confusion, and suprapubic tenderness. Which action should the nurse take FIRST?",
                options: [
                    "A. Increase fluid intake to flush the urinary system",
                    "B. Remove the catheter immediately to eliminate infection source",
                    "C. Obtain urine specimen for culture and notify the provider",
                    "D. Administer prescribed PRN pain medication for comfort"
                ],
                correct: 2,
                rationale: "Signs suggest catheter-associated UTI (CAUTI). The first action is to obtain a urine culture and notify the provider for antibiotic orders. The catheter should not be removed without provider order."
            },
            {
                id: 44,
                category: "Clinical Prioritization",
                type: "select-all",
                question: "A client reports sudden onset of severe flank pain, nausea, and hematuria. Which actions should the nurse take immediately? Select all that apply.",
                options: [
                    "A. Assess pain using 0-10 scale and characteristics",
                    "B. Obtain vital signs and monitor for shock",
                    "C. Encourage increased fluid intake to flush kidneys",
                    "D. Notify the healthcare provider immediately",
                    "E. Strain all urine for stones or sediment",
                    "F. Administer prescribed pain medication"
                ],
                correct: [0, 1, 3, 4],
                rationale: "Sudden severe flank pain with hematuria suggests kidney stones or other serious renal condition. Priority actions include pain assessment, vital signs, provider notification, and straining urine. Avoid fluids until provider evaluation."
            },

            // Medication Effects
            {
                id: 45,
                category: "Medication Effects",
                type: "multiple-choice",
                question: "A client taking furosemide (Lasix) reports awakening 3-4 times nightly to urinate. Which nursing intervention is most appropriate?",
                options: [
                    "A. Advise the client to stop taking the medication",
                    "B. Suggest restricting all fluid intake after noon",
                    "C. Recommend discussing with provider about taking Lasix in the morning",
                    "D. Teach the client to double the morning dose and skip evening dose"
                ],
                correct: 2,
                rationale: "Diuretics should be given in the morning to prevent nocturia. The nurse can educate about timing but cannot change medication orders - this requires provider consultation."
            },
            {
                id: 46,
                category: "Medication Effects",
                type: "select-all",
                question: "Which medications can cause urinary retention? Select all that apply.",
                options: [
                    "A. Antihistamines (e.g., diphenhydramine)",
                    "B. Tricyclic antidepressants",
                    "C. Opioid pain medications",
                    "D. Loop diuretics (e.g., furosemide)",
                    "E. Anticholinergic medications",
                    "F. Beta-blockers"
                ],
                correct: [0, 1, 2, 4],
                rationale: "Medications with anticholinergic effects (antihistamines, tricyclic antidepressants, anticholinergics) and opioids can decrease bladder contractility and increase sphincter tone, causing retention."
            },

            // Patient Teaching Scenarios
            {
                id: 47,
                category: "Patient Teaching",
                type: "multiple-choice",
                question: "A client with a new urostomy asks about bathing. Which statement by the client indicates understanding?",
                options: [
                    "A. 'I should avoid getting the stoma wet during bathing.'",
                    "B. 'I can shower with or without the ostomy pouch in place.'",
                    "C. 'I need to use special antibacterial soap around the stoma.'",
                    "D. 'I should change the pouch immediately before every bath.'"
                ],
                correct: 1,
                rationale: "Clients with urostomies can shower with or without the pouch. The stoma can get wet safely. Gentle soap and water is appropriate - no special products needed."
            },
            {
                id: 48,
                category: "Patient Teaching",
                type: "multiple-choice",
                question: "A client is being discharged with an indwelling catheter. Which statement indicates need for further teaching?",
                options: [
                    "A. 'I'll keep the drainage bag below my bladder level.'",
                    "B. 'I'll clean around the catheter with soap and water daily.'",
                    "C. 'I can disconnect the tubing to clean it thoroughly once a week.'",
                    "D. 'I'll call my doctor if I develop fever or see blood in my urine.'"
                ],
                correct: 2,
                rationale: "The drainage system should never be disconnected as this breaks the closed system and increases infection risk. This statement indicates need for further teaching about maintaining system integrity."
            },

            // Complex Clinical Scenarios  
            {
                id: 49,
                category: "Complex Clinical Scenarios",
                type: "multiple-choice",
                question: "A client with diabetes mellitus has a urine output of 4200 mL in 24 hours and reports excessive thirst. Which complication should the nurse suspect?",
                options: [
                    "A. Diabetic ketoacidosis with osmotic diuresis",
                    "B. Urinary tract infection with increased frequency",
                    "C. Heart failure with compensatory diuresis",
                    "D. Medication-induced diuretic effect"
                ],
                correct: 0,
                rationale: "Polyuria (>2500 mL/day) with polydipsia in a diabetic client suggests poor glycemic control causing osmotic diuresis. This may indicate diabetic ketoacidosis, requiring immediate attention."
            },
            {
                id: 50,
                category: "Complex Clinical Scenarios",
                type: "select-all",
                question: "A client with chronic kidney disease shows signs of fluid retention. Which nursing assessments are priorities? Select all that apply.",
                options: [
                    "A. Daily weight measurement at same time with same scale",
                    "B. Monitor for peripheral edema in dependent areas",
                    "C. Assess lung sounds for crackles or fluid overload",
                    "D. Check for jugular vein distention",
                    "E. Measure abdominal girth for ascites",
                    "F. Monitor urine specific gravity every shift"
                ],
                correct: [0, 1, 2, 3, 4],
                rationale: "Clients with kidney disease are at risk for fluid overload. Priority assessments include daily weights, edema, lung sounds, JVD, and ascites. Specific gravity may not be reliable with kidney disease."
            },

            // Additional High-Yield Questions
            {
                id: 51,
                category: "Clinical Assessment",
                type: "multiple-choice", 
                question: "A client reports burning with urination, frequency, and suprapubic tenderness but no flank pain. Which condition should the nurse suspect?",
                options: [
                    "A. Pyelonephritis (upper UTI)",
                    "B. Cystitis (lower UTI)",
                    "C. Urinary retention",
                    "D. Kidney stones"
                ],
                correct: 1,
                rationale: "Cystitis (lower UTI) presents with dysuria, frequency, urgency, and suprapubic discomfort. Flank pain suggests upper UTI (pyelonephritis). The absence of flank pain indicates lower tract involvement."
            },
            {
                id: 52,
                category: "Clinical Assessment",
                type: "multiple-choice",
                question: "A nurse notes a client's urine is dark amber with a strong odor. Which intervention should the nurse implement first?",
                options: [
                    "A. Obtain a urine specimen for culture and sensitivity",
                    "B. Encourage increased fluid intake unless contraindicated",
                    "C. Check the client's temperature for signs of infection",
                    "D. Notify the healthcare provider of abnormal findings"
                ],
                correct: 1,
                rationale: "Dark amber urine with strong odor typically indicates dehydration and concentrated urine. The priority intervention is increasing fluid intake to dilute the urine, unless medically contraindicated."
            },
            {
                id: 53,
                category: "Urinary Diversion",
                type: "multiple-choice",
                question: "A client with a new ileal conduit asks about the difference between their stoma and a colostomy. Which explanation is most accurate?",
                options: [
                    "A. 'Your stoma drains urine continuously, while a colostomy drains stool intermittently.'",
                    "B. 'An ileal conduit is temporary, while colostomies are usually permanent.'",
                    "C. 'Your stoma is larger and requires different appliances than a colostomy.'",
                    "D. 'There is no significant difference between the two types of stomas.'"
                ],
                correct: 0,
                rationale: "An ileal conduit continuously drains urine and cannot be controlled, while colostomies drain stool and may be regulated. This is the key difference clients need to understand for proper care."
            },
            {
                id: 54,
                category: "Diagnostic Procedures",
                type: "multiple-choice",
                question: "A client is scheduled for an intravenous pyelogram (IVP). Which assessment finding is most important to report before the procedure?",
                options: [
                    "A. Blood pressure of 148/92 mmHg",
                    "B. Allergy to shellfish and iodine",
                    "C. Serum glucose of 110 mg/dL",
                    "D. Heart rate of 88 beats per minute"
                ],
                correct: 1,
                rationale: "IVP uses iodine-based contrast dye. Clients with shellfish/iodine allergies are at risk for severe allergic reactions. This must be reported before the procedure to determine if premedication or alternative testing is needed."
            },
            {
                id: 55,
                category: "Emergency Situations",
                type: "multiple-choice",
                question: "A client becomes restless and confused with a urine output of 15 mL in the past 4 hours. Which action should the nurse take FIRST?",
                options: [
                    "A. Insert a straight catheter to measure residual urine",
                    "B. Check the client's bladder for distention using palpation or bladder scan",
                    "C. Increase IV fluid rate to improve kidney perfusion",
                    "D. Position the client in high Fowler's position to ease breathing"
                ],
                correct: 1,
                rationale: "Oliguria (<30 mL/hr) with restlessness and confusion suggests either urinary retention or kidney problems. Assessment for bladder distention should be done first to determine the cause before intervention."
            },

            // Additional SATA and Priority Questions
            {
                id: 56,
                category: "Nursing Interventions",
                type: "select-all",
                question: "A nurse is caring for an elderly client with functional incontinence. Which interventions are appropriate? Select all that apply.",
                options: [
                    "A. Schedule toileting every 2 hours during the day",
                    "B. Ensure clear, unobstructed path to bathroom",
                    "C. Provide adequate lighting, especially at night",
                    "D. Use indwelling catheter to prevent accidents",
                    "E. Place bedside commode within easy reach",
                    "F. Encourage family to assist with toileting schedule"
                ],
                correct: [0, 1, 2, 4, 5],
                rationale: "Functional incontinence is managed by scheduled toileting, environmental modifications (clear path, lighting), accessibility (commode), and family involvement. Catheters increase infection risk and should be avoided."
            },
            {
                id: 57,
                category: "Medication Management",
                type: "multiple-choice",
                question: "A client with benign prostatic hyperplasia (BPH) is prescribed tamsulosin (Flomax). Which outcome indicates the medication is effective?",
                options: [
                    "A. Decreased episodes of urinary tract infections",
                    "B. Improved urine stream with complete bladder emptying",
                    "C. Reduced nocturia and improved sleep patterns", 
                    "D. Decreased prostate size on digital rectal exam"
                ],
                correct: 1,
                rationale: "Tamsulosin is an alpha-blocker that relaxes smooth muscle in the prostate and bladder neck, improving urine flow and reducing retention symptoms. Improved stream and complete emptying indicate effectiveness."
            },
            {
                id: 58,
                category: "Infection Control",
                type: "multiple-choice",
                question: "A client with an indwelling catheter develops cloudy, foul-smelling urine. Which specimen collection method is most appropriate?",
                options: [
                    "A. Collect urine from the drainage bag using sterile technique",
                    "B. Disconnect the catheter from tubing and collect from the catheter",
                    "C. Use the sampling port on the catheter tubing with sterile syringe",
                    "D. Remove the catheter and collect a clean-catch specimen"
                ],
                correct: 2,
                rationale: "Urine specimens from catheterized clients should be collected from the sampling port using sterile technique. Never collect from the bag or disconnect the system, as this introduces contamination."
            },
            {
                id: 59,
                category: "Fluid Balance",
                type: "multiple-choice",
                question: "A client's intake is 2400 mL and output is 1800 mL over 24 hours. How should the nurse interpret this fluid balance?",
                options: [
                    "A. Normal fluid balance with appropriate output",
                    "B. Positive fluid balance indicating possible retention",
                    "C. Negative fluid balance suggesting dehydration",
                    "D. Critically abnormal requiring immediate intervention"
                ],
                correct: 1,
                rationale: "Positive fluid balance occurs when intake exceeds output (2400 - 1800 = +600 mL). This suggests fluid retention and requires monitoring for edema, weight gain, and signs of fluid overload."
            },
            {
                id: 60,
                category: "Patient Safety",
                type: "select-all",
                question: "A client with nocturia is at risk for falls. Which safety measures should the nurse implement? Select all that apply.",
                options: [
                    "A. Place call light within easy reach of the client",
                    "B. Ensure adequate lighting for nighttime trips to bathroom",
                    "C. Consider bedside commode to reduce walking distance",
                    "D. Restrict all fluids after 6 PM to prevent nocturia",
                    "E. Remove scatter rugs and obstacles from walking path",
                    "F. Encourage use of adult incontinence products"
                ],
                correct: [0, 1, 2, 4],
                rationale: "Fall prevention for clients with nocturia includes call light access, adequate lighting, commode availability, and clear pathways. Restricting fluids can cause other problems, and incontinence products don't address fall risk."
            },

            // Final Priority and Assessment Questions
            {
                id: 61,
                category: "Critical Thinking",
                type: "multiple-choice",
                question: "Four clients need urinary care. Which client should the nurse assess FIRST?",
                options: [
                    "A. Client with UTI asking for pain medication",
                    "B. Client post-prostatectomy with bright red urine and clots",
                    "C. Client with incontinence requesting clean linens",
                    "D. Client asking about proper catheter care techniques"
                ],
                correct: 1,
                rationale: "Bright red urine with clots post-prostatectomy may indicate hemorrhage, which is a potential emergency requiring immediate assessment and intervention. The other situations are important but not immediately life-threatening."
            },
            {
                id: 62,
                category: "Patient Education",
                type: "select-all",
                question: "A client is being taught about preventing UTIs. Which statements by the client indicate understanding? Select all that apply.",
                options: [
                    "A. 'I should drink at least 8 glasses of water daily.'",
                    "B. 'I will wipe from back to front after using the toilet.'",
                    "C. 'I should urinate immediately after sexual intercourse.'",
                    "D. 'I can stop my antibiotics when symptoms improve.'",
                    "E. 'I will avoid tight-fitting underwear and pants.'",
                    "F. 'I should not delay urination when I feel the urge.'"
                ],
                correct: [0, 2, 4, 5],
                rationale: "UTI prevention includes adequate fluid intake, post-coital voiding, loose-fitting clothing, and not delaying urination. Wiping should be front to back, and antibiotics must be completed as prescribed."
            },
            {
                id: 63,
                category: "Gerontological Nursing",
                type: "multiple-choice",
                question: "An 82-year-old client has been incontinent of urine for several months. Which factor is most important to assess first?",
                options: [
                    "A. Cognitive status and ability to recognize urge to void",
                    "B. Current medications and their effects on bladder function",
                    "C. Mobility limitations that prevent timely toilet access",
                    "D. All of the above factors are equally important to assess"
                ],
                correct: 3,
                rationale: "Incontinence in elderly clients is often multifactorial. A comprehensive assessment of cognitive status, medications, and mobility is needed to determine the type(s) of incontinence and develop appropriate interventions."
            },
            {
                id: 64,
                category: "Quality Improvement",
                type: "multiple-choice",
                question: "A unit has experienced an increase in CAUTIs. Which quality improvement intervention would be most effective?",
                options: [
                    "A. Change all indwelling catheters every 5 days",
                    "B. Implement daily assessment of catheter necessity",
                    "C. Start prophylactic antibiotics for all catheterized clients",
                    "D. Use larger catheter sizes to improve drainage"
                ],
                correct: 1,
                rationale: "Daily assessment of catheter necessity and early removal is the most effective CAUTI prevention strategy. Routine catheter changes, prophylactic antibiotics, and larger catheters do not reduce CAUTI rates."
            },
            {
                id: 65,
                category: "Complications",
                type: "multiple-choice",
                question: "A client with chronic urinary retention develops overflow incontinence. Which explanation best describes this condition?",
                options: [
                    "A. Complete loss of bladder control due to neurological damage",
                    "B. Intermittent leaking when intra-abdominal pressure increases",
                    "C. Constant dribbling of urine because the bladder cannot empty completely",
                    "D. Strong sudden urges to void with inability to reach toilet in time"
                ],
                correct: 2,
                rationale: "Overflow incontinence occurs when the bladder cannot empty completely, leading to constant dribbling as urine overflows from the overly full bladder. This is often associated with urinary retention."
            },

            // Final Clinical Scenario Questions
            {
                id: 66,
                category: "Clinical Scenarios",
                type: "multiple-choice",
                question: "A postoperative client has not voided in 10 hours. Bladder scan shows 600 mL residual. Which intervention should the nurse perform first?",
                options: [
                    "A. Encourage oral fluids to stimulate urine production",
                    "B. Apply warm compress to lower abdomen and provide privacy",
                    "C. Insert straight catheter to drain bladder immediately",
                    "D. Contact provider for orders regarding urinary retention"
                ],
                correct: 2,
                rationale: "A bladder scan showing >500 mL with inability to void for 10 hours indicates acute urinary retention requiring immediate drainage. This is a medical emergency that can lead to bladder damage."
            },
            {
                id: 67,
                category: "Pharmacology",
                type: "select-all",
                question: "A client is prescribed bethanechol (Urecholine) for urinary retention. Which teaching points should the nurse include? Select all that apply.",
                options: [
                    "A. This medication stimulates bladder contractions",
                    "B. Take the medication on an empty stomach",
                    "C. You may experience increased saliva production",
                    "D. This medication will cure your retention permanently",
                    "E. Report any difficulty breathing immediately",
                    "F. The medication works by relaxing the bladder sphincter"
                ],
                correct: [0, 1, 2, 4],
                rationale: "Bethanechol is a cholinergic medication that stimulates bladder contractions. Side effects include increased saliva, GI effects, and potential respiratory depression. It should be taken on empty stomach for better absorption."
            },
            {
                id: 68,
                category: "Home Care",
                type: "multiple-choice",
                question: "A home health nurse is visiting a client who performs intermittent self-catheterization. Which observation requires immediate intervention?",
                options: [
                    "A. Client washes hands before and after the procedure",
                    "B. Client uses the same catheter for one week before discarding",
                    "C. Client lubricates the catheter with water-soluble lubricant",
                    "D. Client inserts the catheter until urine flows, then advances slightly"
                ],
                correct: 1,
                rationale: "Intermittent catheters should be clean, not sterile, but should not be reused for a week due to infection risk. Most intermittent catheters are single-use or should be replaced more frequently."
            },
            {
                id: 69,
                category: "Evidence-Based Practice",
                type: "multiple-choice",
                question: "Research shows that which intervention is most effective for preventing UTIs in long-term care residents?",
                options: [
                    "A. Daily cranberry juice supplementation",
                    "B. Prophylactic antibiotic therapy",
                    "C. Comprehensive toileting assistance programs",
                    "D. Routine bladder irrigations with saline"
                ],
                correct: 2,
                rationale: "Evidence shows that comprehensive toileting assistance programs that maintain regular voiding patterns and adequate hygiene are most effective for UTI prevention in long-term care residents."
            },
            {
                id: 70,
                category: "Cultural Considerations",
                type: "multiple-choice",
                question: "A nurse is caring for a client whose cultural background emphasizes modesty. Which approach is most appropriate when providing urinary care?",
                options: [
                    "A. Explain that modesty cannot interfere with necessary medical care",
                    "B. Assign only female nurses to provide care for female clients",
                    "C. Discuss the client's preferences and accommodate when possible",
                    "D. Use medical terminology to make discussions less embarrassing"
                ],
                correct: 2,
                rationale: "Cultural sensitivity requires discussing the client's preferences and accommodating cultural needs when possible while providing safe, effective care. This builds trust and improves compliance."
            },

            // Final Complex Questions
            {
                id: 71,
                category: "Advanced Clinical Reasoning",
                type: "multiple-choice",
                question: "A client with spinal cord injury at L2 level asks about bladder management options. Which information should the nurse provide?",
                options: [
                    "A. 'You will need a permanent indwelling catheter due to your injury level.'",
                    "B. 'Intermittent catheterization may help you regain some independence.'",
                    "C. 'Your bladder function should return to normal within 6 months.'",
                    "D. 'External catheters are the safest long-term option for your condition.'"
                ],
                correct: 1,
                rationale: "Intermittent catheterization can provide independence and reduce infection risk compared to indwelling catheters. With L2 injury, reflex voiding may not return, making intermittent catheterization often the best option."
            },
            {
                id: 72,
                category: "Multisystem Effects",
                type: "select-all",
                question: "A client with end-stage renal disease shows signs of uremia. Which assessment findings should the nurse expect? Select all that apply.",
                options: [
                    "A. Metallic taste in mouth",
                    "B. Pruritus (itching) all over body",
                    "C. Confusion and decreased level of consciousness",
                    "D. Sweet, fruity breath odor",
                    "E. Nausea and vomiting",
                    "F. Muscle twitching and restlessness"
                ],
                correct: [0, 1, 2, 4, 5],
                rationale: "Uremia (high levels of waste products in blood) causes metallic taste, pruritus, altered mental status, GI symptoms, and neuromuscular effects. Sweet fruity breath odor is associated with diabetic ketoacidosis."
            },
            {
                id: 73,
                category: "Therapeutic Communication",
                type: "multiple-choice",
                question: "A client with newly diagnosed bladder cancer asks, 'Will I be able to live a normal life?' Which response demonstrates therapeutic communication?",
                options: [
                    "A. 'Don't worry, bladder cancer has a good prognosis if caught early.'",
                    "B. 'You'll need to ask your doctor about your specific prognosis.'",
                    "C. 'What does living a normal life mean to you?'",
                    "D. 'Many people with bladder cancer live for many years.'"
                ],
                correct: 2,
                rationale: "Therapeutic communication involves exploring the client's feelings and concerns. Asking what 'normal life' means to the client opens discussion about their specific fears and hopes."
            },
            {
                id: 74,
                category: "Interdisciplinary Care",
                type: "multiple-choice",
                question: "A client with complex urinary elimination problems would benefit most from consultation with which specialist?",
                options: [
                    "A. Nephrologist for all urinary problems",
                    "B. Urologist for surgical interventions only",
                    "C. Wound, Ostomy, and Continence Nurse (WOCN)",
                    "D. Physical therapist for mobility issues"
                ],
                correct: 2,
                rationale: "A WOCN specialist has expertise in all aspects of urinary elimination problems, including incontinence management, catheter care, urinary diversions, and patient education. They provide comprehensive specialized care."
            },
            {
                id: 75,
                category: "Legal and Ethical Issues",
                type: "multiple-choice",
                question: "A confused client repeatedly attempts to remove their indwelling catheter. Which action is most appropriate?",
                options: [
                    "A. Apply restraints to prevent catheter removal",
                    "B. Discuss with provider whether catheter is still necessary",
                    "C. Sedate the client to prevent self-harm",
                    "D. Move the client closer to nurses' station for observation"
                ],
                correct: 1,
                rationale: "When a client attempts to remove a catheter, first assess whether it's still medically necessary. Removing unnecessary catheters prevents complications and eliminates the need for restraints or sedation."
            },

            // Bonus comprehensive scenario questions
            {
                id: 76,
                category: "Comprehensive Care",
                type: "select-all",
                question: "A nurse is developing a care plan for a client with multiple urinary elimination problems. Which interventions address both prevention and treatment? Select all that apply.",
                options: [
                    "A. Implement a scheduled toileting program",
                    "B. Teach proper perineal hygiene techniques",
                    "C. Monitor intake and output closely",
                    "D. Provide education about bladder irritants",
                    "E. Ensure adequate pain management",
                    "F. Encourage family involvement in care"
                ],
                correct: [0, 1, 2, 3, 5],
                rationale: "Comprehensive urinary care includes scheduled toileting (prevents retention/incontinence), hygiene education (prevents UTI), I&O monitoring (detects problems), bladder irritant education (prevents symptoms), and family involvement (ensures continuity)."
            },
            {
                id: 77,
                category: "Emergency Response",
                type: "multiple-choice",
                question: "A client with a suprapubic catheter calls the nurse reporting that the catheter fell out. Which action should the nurse take immediately?",
                options: [
                    "A. Insert a Foley catheter through the urethra temporarily",
                    "B. Apply pressure to the suprapubic site and notify provider immediately",
                    "C. Insert a sterile catheter into the suprapubic opening if patent",
                    "D. Document the incident and wait for provider to replace catheter"
                ],
                correct: 2,
                rationale: "If a suprapubic catheter is accidentally removed, the tract can close quickly. If the opening is still patent, insert a sterile catheter immediately and notify the provider. Delaying replacement may require surgical intervention."
            },
            {
                id: 78,
                category: "Technology and Innovation",
                type: "multiple-choice",
                question: "A client asks about a bladder scanner the nurse is using. Which explanation is most accurate?",
                options: [
                    "A. 'This device measures how well your kidneys are functioning.'",
                    "B. 'It uses ultrasound to estimate urine volume in your bladder non-invasively.'",
                    "C. 'This scanner can detect urinary tract infections without a urine sample.'",
                    "D. 'It determines whether you need a urinary catheter inserted.'"
                ],
                correct: 1,
                rationale: "A bladder scanner uses ultrasound technology to non-invasively estimate urine volume in the bladder, helping determine if urinary retention is present without requiring catheterization for measurement."
            },
            {
                id: 79,
                category: "Research and Outcomes",
                type: "multiple-choice",
                question: "A nursing unit wants to improve their CAUTI rates. Which outcome measure would best indicate program effectiveness?",
                options: [
                    "A. Decreased average length of stay for catheterized patients",
                    "B. Reduced number of CAUTIs per 1000 catheter days",
                    "C. Increased patient satisfaction scores regarding catheter care",
                    "D. Higher compliance rates with daily catheter necessity assessments"
                ],
                correct: 1,
                rationale: "CAUTI rates are measured as infections per 1000 catheter days, which accounts for both the number of infections and duration of catheter use. This is the standard quality metric for CAUTI prevention programs."
            },
            {
                id: 80,
                category: "Future Practice",
                type: "multiple-choice",
                question: "A new graduate nurse asks about current trends in urinary elimination care. Which development represents best practice evolution?",
                options: [
                    "A. Increased use of indwelling catheters for convenience",
                    "B. Focus on catheter alternatives and early removal strategies",
                    "C. Routine prophylactic antibiotics for all catheterized clients",
                    "D. Standardized catheter change schedules regardless of indication"
                ],
                correct: 1,
                rationale: "Current best practice emphasizes avoiding unnecessary catheterization, using alternatives when possible (external catheters, scheduled toileting), and removing catheters as soon as they're no longer medically necessary."
            },

            // ===== NEW 30 NCLEX QUESTIONS (Set 2) =====

            {
                id: 81,
                category: "Catheterization",
                type: "multiple-choice",
                question: "A nurse is inserting an indwelling catheter in an uncircumcised male client. Which action is essential during the procedure?",
                options: [
                    "A. Apply lubricant to the entire length of the catheter",
                    "B. Retract the foreskin and hold it retracted until the catheter is fully inserted",
                    "C. Insert the catheter 2-3 inches until urine flows",
                    "D. Inflate the balloon before confirming urine return"
                ],
                correct: 1,
                rationale: "For uncircumcised males, the foreskin MUST be retracted before cleansing and held retracted until the catheter is inserted. This prevents contamination of the urinary meatus and catheter before insertion."
            },
            {
                id: 82,
                category: "Catheterization",
                type: "multiple-choice",
                question: "When inserting a catheter in a female client, the nurse inserts the catheter and no urine returns after 2-3 inches. What should the nurse do FIRST?",
                options: [
                    "A. Inflate the balloon and wait for urine",
                    "B. Remove the catheter and notify the provider",
                    "C. Recognize the catheter may be in the vagina; leave it as a landmark and insert a new sterile catheter into the urethra",
                    "D. Push the catheter in further until urine appears"
                ],
                correct: 2,
                rationale: "If inserted into the vagina, leave the catheter in place as a visual landmark to avoid repeating the error. Open a new sterile catheter and insert into the correct urethral opening. Remove the vaginal catheter after successful urethral placement."
            },
            {
                id: 83,
                category: "Lab Values",
                type: "multiple-choice",
                question: "A client's lab results show BUN 28 mg/dL and creatinine 2.1 mg/dL. How should the nurse interpret these results?",
                options: [
                    "A. Both values are within normal limits",
                    "B. Both values are elevated, suggesting impaired kidney function",
                    "C. BUN is normal but creatinine is elevated",
                    "D. These values indicate dehydration only"
                ],
                correct: 1,
                rationale: "Normal BUN is 10-20 mg/dL and normal creatinine is 0.5-1.1 mg/dL (women) or 0.6-1.3 mg/dL (men). Both values are elevated, suggesting the kidneys are not effectively filtering waste — impaired renal function."
            },
            {
                id: 84,
                category: "Diagnostic Procedures",
                type: "select-all",
                question: "A client is scheduled for an intravenous pyelography (IVP). Which are contraindications or important considerations? Select all that apply.",
                options: [
                    "A. Pregnancy",
                    "B. Allergy to iodine",
                    "C. Currently taking metformin",
                    "D. History of asthma",
                    "E. Severe kidney disease",
                    "F. Allergy to penicillin"
                ],
                correct: [0, 1, 4],
                rationale: "IVP involves IV contrast dye. Contraindications include pregnancy, allergy to iodine (contrast contains iodine), and severe kidney disease. The patient must be NPO 8-12 hours before and should not eat or drink for 8-12 hours before the test."
            },
            {
                id: 85,
                category: "I&O Monitoring",
                type: "multiple-choice",
                question: "A nurse is calculating a client's 8-hour intake. The client consumed: 1 cup of coffee, 6 oz juice, 1 bowl of gelatin (120 mL), and received 500 mL IV fluids. What is the total intake?",
                options: [
                    "A. 800 mL",
                    "B. 920 mL",
                    "C. 1000 mL",
                    "D. 1100 mL"
                ],
                correct: 2,
                rationale: "Coffee cup = 240 mL, 6 oz juice = 180 mL, gelatin = 120 mL (liquid at room temperature counts), IV = 500 mL. Total: 240 + 180 + 120 + 500 = 1040 mL. Closest answer is 1000 mL accounting for standard measurement variations."
            },
            {
                id: 86,
                category: "Catheterization",
                type: "multiple-choice",
                question: "A nurse is inserting a catheter in a male client and meets resistance. Which action is most appropriate?",
                options: [
                    "A. Force the catheter past the resistance",
                    "B. Apply gentle steady pressure and ask the client to take deep breaths and bear down slightly",
                    "C. Immediately remove the catheter and document the attempt",
                    "D. Inflate the balloon to dilate the urethra"
                ],
                correct: 1,
                rationale: "With gentle pressure, grasp and straighten the penis at approximately 45 degrees from the abdomen. Ask the patient to take deep breaths to relax abdominal muscles. If resistance persists, a coudé catheter or physician consult may be needed. NEVER force a catheter."
            },
            {
                id: 87,
                category: "Specimen Collection",
                type: "multiple-choice",
                question: "A nurse needs to obtain a urine specimen from a client with an indwelling catheter. Which technique is correct?",
                options: [
                    "A. Disconnect the catheter from the drainage bag to collect urine",
                    "B. Obtain the specimen from the collection port on the drainage tubing using sterile technique",
                    "C. Empty the drainage bag into a specimen cup",
                    "D. Remove the catheter and have the client void into a cup"
                ],
                correct: 1,
                rationale: "Obtain specimens from the collection port on the side of the drainage tubing using sterile technique. Never disconnect the closed system (increases CAUTI risk) or collect from the drainage bag (old urine, contaminated)."
            },
            {
                id: 88,
                category: "Urinary Diversion",
                type: "multiple-choice",
                question: "A client with an ileal conduit asks why the stoma is red and moist. Which response by the nurse is most appropriate?",
                options: [
                    "A. 'The redness means you have an infection. I'll notify the doctor.'",
                    "B. 'A healthy stoma should be pink to red and moist, similar to the inside of your mouth.'",
                    "C. 'We need to apply medication to reduce the inflammation.'",
                    "D. 'The stoma will become less red as it heals over time.'"
                ],
                correct: 1,
                rationale: "A normal, healthy stoma is pink to beefy red and moist — this is normal intestinal mucosa. The nurse should assess stoma condition regularly. Concerning findings would be pale, dusky, or dark colored stoma (indicating poor blood supply)."
            },
            {
                id: 89,
                category: "CAUTI Prevention",
                type: "select-all",
                question: "Which nursing interventions help prevent catheter-associated urinary tract infections (CAUTIs)? Select all that apply.",
                options: [
                    "A. Keep drainage bag below the level of the bladder at all times",
                    "B. Perform catheter care with soap and water at least daily",
                    "C. Routinely change catheters every 7 days",
                    "D. Empty drainage bag when one-third to one-half full",
                    "E. Maintain a closed drainage system",
                    "F. Secure catheter to prevent pulling and trauma"
                ],
                correct: [0, 1, 3, 4, 5],
                rationale: "CAUTI prevention includes: bag below bladder, daily catheter care, empty bag regularly, maintain closed system, secure catheter. Routine catheter changes are NOT recommended — change only when indicated (debris, encrustation)."
            },
            {
                id: 90,
                category: "Clinical Assessment",
                type: "multiple-choice",
                question: "A nurse is performing a bladder scan on a postoperative client who has not voided for 6 hours. The scan shows 650 mL. What action should the nurse take?",
                options: [
                    "A. Encourage the client to wait and try again in 2 hours",
                    "B. Perform intermittent straight catheterization as ordered",
                    "C. Document the finding and continue monitoring",
                    "D. Apply warm compresses and run water"
                ],
                correct: 1,
                rationale: "A bladder volume of 650 mL with inability to void for 6 hours post-op indicates urinary retention requiring intervention. Straight catheterization relieves the retention. Waiting longer increases risk of bladder distention and injury."
            },
            {
                id: 91,
                category: "Patient Teaching",
                type: "multiple-choice",
                question: "A nurse is teaching a client how to perform Kegel exercises. Which instruction is correct?",
                options: [
                    "A. 'Tighten your pelvic muscles and hold for 30 seconds, then relax for 5 seconds.'",
                    "B. 'Tighten your muscles for 3-4 seconds, relax for 30 seconds, then repeat 10 times.'",
                    "C. 'Tighten as hard as possible and hold until you feel fatigued.'",
                    "D. 'Only perform these exercises while lying down for best results.'"
                ],
                correct: 1,
                rationale: "Correct Kegel technique: tighten circumvaginal muscles for 3-4 seconds, relax 30 seconds, repeat. Perform 10 reps in each set, gradually increasing to 3 sets of 5 contractions. Can be done sitting or standing. Improvement seen in 8-10 weeks."
            },
            {
                id: 92,
                category: "Abnormal Urination Patterns",
                type: "multiple-choice",
                question: "A client with uncontrolled diabetes reports producing over 3000 mL of urine daily. Which term best describes this finding?",
                options: [
                    "A. Oliguria",
                    "B. Anuria",
                    "C. Polyuria",
                    "D. Dysuria"
                ],
                correct: 2,
                rationale: "Polyuria is excessive urine output ≥2500 mL/day. Uncontrolled diabetes causes polyuria because excess glucose in blood is filtered by kidneys, pulling water with it (osmotic diuresis)."
            },
            {
                id: 93,
                category: "Nursing Interventions",
                type: "multiple-choice",
                question: "A nurse is assisting a client to use a bedpan. Which intervention promotes urination?",
                options: [
                    "A. Keep the room lights bright and stay at the bedside",
                    "B. Use a cold bedpan to stimulate voiding reflex",
                    "C. Place the client in high Fowler's position and provide privacy",
                    "D. Limit fluid intake before placing the bedpan"
                ],
                correct: 2,
                rationale: "High Fowler's position increases intra-abdominal pressure to stimulate voiding. Warm the bedpan before use (cold inhibits voiding). Provide privacy — anxiety from lack of privacy causes muscles to tighten, making voiding difficult."
            },
            {
                id: 94,
                category: "Incontinence Types",
                type: "multiple-choice",
                question: "A 78-year-old female client reports losing urine when she coughs, laughs, or picks up her grandchildren. She has had three vaginal deliveries. Which type of incontinence does she most likely have?",
                options: [
                    "A. Urge incontinence",
                    "B. Stress incontinence",
                    "C. Overflow incontinence",
                    "D. Functional incontinence"
                ],
                correct: 1,
                rationale: "Stress incontinence is loss of urine with increased intra-abdominal pressure (coughing, laughing, lifting). Risk factors include age, multiple vaginal deliveries (weakened pelvic floor), obesity, and postmenopausal changes."
            },
            {
                id: 95,
                category: "Catheterization",
                type: "multiple-choice",
                question: "Which type of catheter is BEST suited for continuous closed bladder irrigation after prostate surgery?",
                options: [
                    "A. Single-lumen straight catheter",
                    "B. Double-lumen Foley catheter",
                    "C. Triple-lumen catheter",
                    "D. Condom catheter"
                ],
                correct: 2,
                rationale: "A triple-lumen catheter is the best choice for closed continuous irrigation. One lumen drains urine, one inflates the balloon, and the third allows sterile irrigation fluid to flow in — used after prostate surgery to prevent clot formation."
            },
            {
                id: 96,
                category: "Emergency Situations",
                type: "multiple-choice",
                question: "A nurse is draining an overdistended bladder with a straight catheter. After draining 1000 mL, what should the nurse do?",
                options: [
                    "A. Continue draining until the bladder is completely empty",
                    "B. Clamp the tubing and allow drainage to continue slowly to prevent complications",
                    "C. Remove the catheter immediately",
                    "D. Irrigate the bladder with normal saline"
                ],
                correct: 1,
                rationale: "Draining an overdistended bladder too quickly may induce spasms, prevent complete emptying, or cause rapid decompression leading to hypotension — especially dangerous in patients with spinal cord injuries. Clamp briefly, then allow gradual drainage."
            },
            {
                id: 97,
                category: "UTI Prevention and Teaching",
                type: "select-all",
                question: "A nurse is teaching a female client about preventing urinary tract infections. Which instructions should be included? Select all that apply.",
                options: [
                    "A. Wipe from front to back after toileting",
                    "B. Drink at least 8 glasses of water per day",
                    "C. Take bubble baths to keep the perineal area clean",
                    "D. Void after sexual intercourse",
                    "E. Wear cotton-crotch underwear",
                    "F. Use scented soap in the perineal area"
                ],
                correct: [0, 1, 3, 4],
                rationale: "UTI prevention: wipe front to back, drink plenty of water, void after intercourse, wear cotton underwear, avoid tight clothing. Avoid bubble baths, scented soaps/sprays in perineal area — these promote bacterial growth and irritation."
            },
            {
                id: 98,
                category: "Normal Urine Characteristics",
                type: "multiple-choice",
                question: "A client is taking rifampin for tuberculosis. The nurse should inform the client that their urine may turn which color?",
                options: [
                    "A. Blue-green",
                    "B. Orange-red",
                    "C. Dark brown",
                    "D. Bright yellow"
                ],
                correct: 1,
                rationale: "Rifampin commonly causes orange-red discoloration of urine, tears, and sweat. This is an expected side effect and not harmful. Other meds: phenazopyridine → orange, metronidazole → brown/tea-colored."
            },
            {
                id: 99,
                category: "Developmental Factors",
                type: "multiple-choice",
                question: "The parents of a 4-year-old are concerned because their child still wets the bed at night. Which response by the nurse is most appropriate?",
                options: [
                    "A. 'Your child should be referred to a urologist immediately.'",
                    "B. 'Nocturnal enuresis is common until age 5 and should not be considered a problem yet.'",
                    "C. 'You should restrict all fluids after 3 PM.'",
                    "D. 'This indicates a urinary tract infection; we need a urine sample.'"
                ],
                correct: 1,
                rationale: "Full bladder control is attained between ages 3-5. Nocturnal enuresis is not considered a problem until after age 5. Evaluation by AAP, ASPN, and NKF Patient Education Collaborative is recommended only after age 5 if it persists."
            },
            {
                id: 100,
                category: "Peritoneal Dialysis",
                type: "multiple-choice",
                question: "A nurse is caring for a client receiving peritoneal dialysis. Which finding requires immediate intervention?",
                options: [
                    "A. The dialysate is clear when draining",
                    "B. The client reports mild abdominal fullness during the dwell time",
                    "C. The outflow dialysate appears cloudy",
                    "D. The client's weight decreased by 0.5 kg after the treatment"
                ],
                correct: 2,
                rationale: "Cloudy dialysate outflow is a sign of peritonitis (infection of the peritoneal membrane), which is a serious complication requiring immediate intervention. Normal outflow should be clear or slightly yellow."
            },
            {
                id: 101,
                category: "Catheterization",
                type: "multiple-choice",
                question: "A nurse is preparing to insert a Foley catheter in a female client. What is the expected insertion length before urine return?",
                options: [
                    "A. 1 inch",
                    "B. 2-3 inches",
                    "C. 5-6 inches",
                    "D. 7-9 inches"
                ],
                correct: 1,
                rationale: "For female catheterization, insert 2-3 inches until urine appears, then advance an additional 1-2 inches to ensure the catheter is firmly in the bladder. The female urethra is approximately 1.5-2 inches long."
            },
            {
                id: 102,
                category: "Catheterization",
                type: "multiple-choice",
                question: "When catheterizing a male client, the nurse should insert the catheter approximately how far?",
                options: [
                    "A. 2-3 inches",
                    "B. 4-5 inches",
                    "C. 7-9 inches",
                    "D. 10-12 inches"
                ],
                correct: 2,
                rationale: "Male urethral length is approximately 7-9 inches. Insert the catheter 7-9 inches until urine appears. The additional length accounts for the longer male urethra including passage past the prostate gland."
            },
            {
                id: 103,
                category: "Clinical Assessment",
                type: "select-all",
                question: "A nurse is assessing a client's urine. Which findings should be reported to the healthcare provider? Select all that apply.",
                options: [
                    "A. Pale yellow color",
                    "B. Strong foul odor",
                    "C. Cloudy appearance with sediment",
                    "D. Specific gravity 1.015",
                    "E. Dark amber color",
                    "F. Output of 20 mL/hr"
                ],
                correct: [1, 2, 4, 5],
                rationale: "Report: foul odor (infection), cloudy/sediment (bacteria, blood), dark amber (dehydration or liver issues), and output <30 mL/hr (decreased renal perfusion — CRITICAL). Pale yellow and specific gravity 1.015 are normal findings."
            },
            {
                id: 104,
                category: "Condom Catheter",
                type: "multiple-choice",
                question: "A nurse is applying a condom catheter. Which action is most important to prevent complications?",
                options: [
                    "A. Apply adhesive tape circumferentially around the base of the penis",
                    "B. Leave 1-2 inches of space at the tip of the catheter",
                    "C. Apply the catheter as tightly as possible to prevent leakage",
                    "D. Change the catheter every 3 days to prevent skin breakdown"
                ],
                correct: 1,
                rationale: "Leave 1-2 inches at the tip to prevent pressure on the glans. Apply a new condom catheter DAILY. Do NOT apply circumferential tape (risks penile strangulation). Assess skin integrity before each application."
            },
            {
                id: 105,
                category: "Bladder Retraining",
                type: "multiple-choice",
                question: "A nurse is developing a bladder retraining program for a client with urinary incontinence. Which schedule is most appropriate to start with?",
                options: [
                    "A. Void every 30 minutes during waking hours",
                    "B. Void on awakening, every 1-2 hours during day, before bedtime, and every 4 hours at night",
                    "C. Void only when the urge is strong",
                    "D. Void every 4 hours during the day and not at all at night"
                ],
                correct: 1,
                rationale: "Bladder retraining starts with a regular schedule: on awakening, every 1-2 hours during the day, before bedtime, and every 4 hours at night. Gradually increase time intervals as the patient develops control."
            },
            {
                id: 106,
                category: "Fluid Balance",
                type: "multiple-choice",
                question: "A client with a history of recurrent UTIs and renal calculi asks about fluid intake. Which recommendation is most appropriate?",
                options: [
                    "A. Limit fluids to 1000 mL/day to reduce urinary frequency",
                    "B. Increase fluid intake to approximately 3000 mL/day to flush the urinary tract",
                    "C. Drink only when thirsty",
                    "D. Replace water with cranberry juice exclusively"
                ],
                correct: 1,
                rationale: "For UTIs and renal calculi, increase fluids to approximately 3000 mL/day to flush the urinary tract and prevent stone formation. Adequate hydration keeps urine dilute, reducing bacterial concentration and mineral crystallization."
            },
            {
                id: 107,
                category: "Delegation",
                type: "multiple-choice",
                question: "Which urinary elimination task can the nurse safely delegate to unlicensed assistive personnel (UAP)?",
                options: [
                    "A. Inserting a straight catheter for a urine specimen",
                    "B. Teaching a client about Kegel exercises",
                    "C. Measuring and recording urinary output and reporting findings",
                    "D. Assessing a client's urine for abnormal characteristics"
                ],
                correct: 2,
                rationale: "UAP can measure and record I&O and report findings to the nurse. Catheter insertion, patient teaching, and assessment are nursing responsibilities that cannot be delegated. UAP should report any pain, color changes, or abnormal findings."
            },
            {
                id: 108,
                category: "Suprapubic Catheter",
                type: "multiple-choice",
                question: "A client with a suprapubic catheter asks why it was placed through the abdomen instead of the urethra. Which explanation is most accurate?",
                options: [
                    "A. 'Suprapubic catheters are cheaper and easier to maintain.'",
                    "B. 'Your urethral catheterization was contraindicated or unsuccessful, so this provides an alternative drainage route.'",
                    "C. 'All surgical patients receive suprapubic catheters.'",
                    "D. 'Suprapubic catheters never cause infections.'"
                ],
                correct: 1,
                rationale: "Suprapubic catheters are placed when urethral catheterization is contraindicated or unsuccessful. Common indications include urethral obstructions, prostate cancer, BPH. Placed surgically 4-5 cm above the symphysis pubis under anesthesia."
            },
            {
                id: 109,
                category: "Lab Values",
                type: "multiple-choice",
                question: "A client's urinalysis shows a pH of 8.5. Which condition could cause this finding?",
                options: [
                    "A. Metabolic acidosis from diabetic ketoacidosis",
                    "B. Metabolic alkalosis from prolonged vomiting",
                    "C. Normal dietary intake of high-protein foods",
                    "D. Dehydration from inadequate fluid intake"
                ],
                correct: 1,
                rationale: "Normal urine pH is approximately 6 (slightly acidic), range 4-9. A pH of 8.5 is alkaline, which can occur with metabolic alkalosis (e.g., prolonged vomiting losing stomach acid). Acidosis would produce acidic urine."
            },
            {
                id: 110,
                category: "Infection Control",
                type: "multiple-choice",
                question: "When performing perineal care for a female client with an indwelling catheter, which technique is correct?",
                options: [
                    "A. Clean from the anal area toward the urethral meatus",
                    "B. Clean from the urethral meatus downward along the catheter at least 4 inches",
                    "C. Use the same washcloth for the entire perineal area",
                    "D. Clean around the catheter in circular motions only"
                ],
                correct: 1,
                rationale: "Clean from the urethral meatus downward along the catheter at least 4 inches. Always clean from least contaminated to most contaminated area (front to back for females). Use soap and water or chlorhexidine daily."
            }
        ];

// Schema validation function
function validateQuestions() {
    const warnings = [];
    const usedIds = new Set();
    
    allQuestions.forEach((question, index) => {
        const questionRef = `Question[${index}]`;
        
        // Check required fields
        if (!question.id || typeof question.id !== 'number') {
            warnings.push(`${questionRef}: Missing or invalid id`);
        }
        
        if (usedIds.has(question.id)) {
            warnings.push(`${questionRef}: Duplicate id ${question.id}`);
        }
        usedIds.add(question.id);
        
        if (!question.category || question.category.trim() === '') {
            warnings.push(`${questionRef}: Missing or empty category`);
        }
        
        if (!question.question || question.question.trim() === '') {
            warnings.push(`${questionRef}: Missing or empty question`);
        }
        
        if (!Array.isArray(question.options) || question.options.length !== 4) {
            warnings.push(`${questionRef}: Must have exactly 4 options`);
        }
        
        if (typeof question.correct !== 'number' || question.correct < 0 || question.correct > 3) {
            warnings.push(`${questionRef}: Correct answer must be 0-3`);
        }
        
        if (!question.rationale || question.rationale.trim() === '') {
            warnings.push(`${questionRef}: Missing or empty rationale`);
        }
    });
    
    if (warnings.length > 0) {
        console.warn('Questions validation warnings:');
        warnings.forEach(warning => console.warn('⚠️', warning));
    }
    
    return warnings.length === 0;
}

// Run validation when loaded
if (typeof document !== 'undefined') {
    document.addEventListener('DOMContentLoaded', () => {
        validateQuestions();
    });
}
