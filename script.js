// A simple array of quiz questions
const questions = [
    {
        question: "What is the capital of France?",
        options: ["Berlin", "Madrid", "Paris", "Rome"],
        answer: "Paris"
    },
    {
        question: "What is 2 + 2?",
        options: ["3", "4", "5", "6"],
        answer: "4"
    },
    {
        question: "Who wrote 'To Kill a Mockingbird'?",
        options: ["Harper Lee", "Mark Twain", "J.K. Rowling", "Ernest Hemingway"],
        answer: "Harper Lee"
    },
    {
        question: "What is the largest planet in our solar system?",
        options: ["Earth", "Mars", "Jupiter", "Saturn"],
        answer: "Jupiter"
    }
];

// Get elements from the HTML
const quizContainer = document.getElementById('quiz');
const submitButton = document.getElementById('submit');
const nextButton = document.getElementById('next');

let currentQuestionIndex = 0;
let score = 0;
let selectedOption = null;

// Function to display a question
function displayQuestion() {
    // Clear previous question
    quizContainer.innerHTML = '';
    selectedOption = null;
    submitButton.style.display = 'block';
    nextButton.style.display = 'none';

    // Get the current question object
    const currentQuestion = questions[currentQuestionIndex];

    // Create the question element
    const questionElement = document.createElement('div');
    questionElement.classList.add('question');
    questionElement.textContent = currentQuestion.question;
    quizContainer.appendChild(questionElement);

    // Create a list for options
    const optionsList = document.createElement('ul');
    optionsList.classList.add('options-list');

    // Loop through options and create list items
    currentQuestion.options.forEach(option => {
        const optionItem = document.createElement('li');
        optionItem.classList.add('option-item');
        optionItem.textContent = option;
        optionItem.addEventListener('click', () => selectOption(optionItem));
        optionsList.appendChild(optionItem);
    });

    quizContainer.appendChild(optionsList);
}

// Function to handle option selection
function selectOption(optionItem) {
    // Deselect any previously selected option
    const previousSelected = document.querySelector('.option-item.selected');
    if (previousSelected) {
        previousSelected.classList.remove('selected');
    }

    // Select the new option
    optionItem.classList.add('selected');
    selectedOption = optionItem.textContent;
}

// Function to check the answer
function checkAnswer() {
    const currentQuestion = questions[currentQuestionIndex];
    
    // Check if an option has been selected
    if (!selectedOption) {
        alert("Please select an answer!");
        return;
    }

    const allOptions = document.querySelectorAll('.option-item');
    allOptions.forEach(option => {
        // Disable clicking on options after submitting
        option.style.pointerEvents = 'none';

        // Check for the correct answer
        if (option.textContent === currentQuestion.answer) {
            option.classList.add('correct');
        } else if (option.textContent === selectedOption) {
            // Mark the user's incorrect answer
            option.classList.add('incorrect');
        }
    });

    // Check if the selected answer is correct
    if (selectedOption === currentQuestion.answer) {
        score++;
    }

    // Hide submit button and show next button
    submitButton.style.display = 'none';
    nextButton.style.display = 'block';
}

// Function to move to the next question or show results
function nextQuestion() {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        displayQuestion();
    } else {
        showResults();
    }
}

// Function to show the final results
function showResults() {
    quizContainer.innerHTML = '';
    submitButton.style.display = 'none';
    nextButton.style.display = 'none';

    const resultsElement = document.createElement('div');
    resultsElement.classList.add('results');
    resultsElement.textContent = `You scored ${score} out of ${questions.length}!`;
    quizContainer.appendChild(resultsElement);
}

// Event listeners for the buttons
submitButton.addEventListener('click', checkAnswer);
nextButton.addEventListener('click', nextQuestion);

// Start the quiz
displayQuestion();