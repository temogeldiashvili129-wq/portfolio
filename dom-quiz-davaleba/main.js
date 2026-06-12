fetch('./question.json')
    .then((data) => data.json())
    .then((data) => {
    questions = [...data];

    renderQuestion();
});

let questions = [];

const options = document.querySelector('.options');

const h2 = document.querySelector('h2');

const btn = document.getElementById('next-btn');

const scoreValue = document.getElementById('score-value');

const container = document.querySelector('.container');

let currentIndex = 0;
let currentscore = 0;

function renderQuestion() {

    options.innerHTML = '';
    btn.disabled = true;
    h2.textContent = questions[currentIndex].question;
    for(let i = 0; i<questions[currentIndex].options.length; i++){


        // const div = document.createElement('div');
        // div.classList.add('option');

        const radio = document.createElement('input');
        radio.type = 'radio';
        // radio.id = `question-${currentIndex}-${i}`;
        radio.name = `question-${currentIndex}`;  
        radio.value = questions[currentIndex].options[i];

        radio.addEventListener('input', () => {
            btn.disabled = false;
            const allLabels = document.querySelectorAll('.options label');
            allLabels.forEach(label => label.classList.remove('selected'));
            label.classList.add('selected');
            
        });

        const label = document.createElement('label');
        // label.htmlFor = `question-${currentIndex}-${i}`;
        label.textContent = questions[currentIndex].options[i];

        // div.append(radio, label);
        label.append(radio);

        options.append(label);
    }
};


btn.addEventListener('click', () => {
    const chosenOption = document.querySelector('input[type="radio"]:checked');

    if(chosenOption === null){
        alert('Please select an option.');
        return;
    }

    if(chosenOption.value === questions[currentIndex].correct){
        currentscore++;
        scoreValue.textContent = currentscore;
    }

    currentIndex++;
    if(currentIndex < questions.length){
        renderQuestion();
    }else{
        quizCompleted();
    }





});

function quizCompleted() {
    container.innerHTML = `
        <h2>Quiz Completed!</h2>
        <p>Your final score is: ${currentscore} out of ${questions.length}</p>
        <button onclick="location.reload()">Restart Quiz</button>
    `;


}

