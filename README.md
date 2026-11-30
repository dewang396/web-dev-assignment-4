# web-dev-assignment-4
Prompt Quizzer – A Quiz Game

Web Dev I – Lab Assignment 4

A simple JavaScript quiz game that runs entirely in the browser console. It uses prompt() to ask questions and alert() to give instant feedback. No HTML or DOM manipulation is needed.

Features
10 questions per game
Section A: 5 one-word questions (type the answer)
Section B: 5 multiple-choice questions (MCQs), picked at random from a pool of 10 each time you play
Questions stored in arrays of objects (oneWordQuestions, mcqPool, combined into quizQuestions for each game)
Smart answer checking using toLowerCase() and trim(), so capital letters and extra spaces don't matter
MCQ answers can be typed as a letter (b) or as the full option text
Instant feedback after every question with alert()
Hints shown along with the correct answer when you get a question wrong
Timer: 20-second limit per question, measured with Date.now()
The time taken is shown after each answer (alert and console)
Answers that take longer than the limit get no point
Total quiz time is shown at the end
Score tracking with a score variable and a final score out of 10
Score-based messages (for example, "Perfect score! Excellent work!")
High score saved with localStorage
Restart option: you are asked if you want to play again
How to Run
Open any browser (Chrome is recommended).
Press F12 (or right-click → Inspect) and open the Console tab.
If the browser blocks pasting, type allow pasting and press Enter.
Copy the entire contents of quiz.js, paste it into the console, and press Enter.
Answer each prompt and read the feedback in the alerts.
How to Play
Click OK on the section alerts to move on.
For one-word questions, type your answer and click OK.
For MCQs, type the option letter (A, B, C or D) or the answer text.
Click Cancel at any time to quit the quiz.
At the end, check your score, total time and high score, then choose whether to play again.
Code Structure
Part	Purpose
oneWordQuestions	Array of 5 one-word questions with answers and hints
mcqPool	Array of 10 MCQs; 5 are picked at random each game
shuffle()	Randomly shuffles an array (Fisher-Yates)
buildQuizQuestions()	Combines the 5 one-word questions with 5 random MCQs
buildPromptText()	Builds the text shown in each prompt
resolveAnswer()	Normalizes input and converts MCQ letters to the answer text
getScoreMessage()	Returns a message based on the score
getHighScore() / saveHighScore()	Read and save the high score with localStorage
runQuiz()	Main quiz logic: for loop, prompts, checks, feedback, score and timer
startQuiz()	Runs the quiz and handles the play-again option
Concepts Used
Arrays and objects
for loops and while loops
Conditionals (if / else if / else)
Functions
prompt(), alert() and confirm()
String methods: toLowerCase() and trim()
Template literals
Date.now() for timing
localStorage
Notes
prompt() pauses the page while it is open, so a live on-screen countdown is not possible. The timer measures how long you took and checks it after you answer.
localStorage may not work on some pages (for example about:blank). The quiz still runs, but the high score won't be saved there.
