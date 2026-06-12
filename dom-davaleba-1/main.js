// const btn1 = document.getElementById('btn-1');
// const text1 = document.getElementById('text-1');
// const icon1 = document.getElementById('arrow-icon');

// btn1.addEventListener('click', () => {
//     btn1.classList.toggle('opened');
//     text1.classList.toggle('opened');
//     icon1.classList.toggle('arrow-btn');
// });

const questions = [...document.querySelectorAll('.question')];

for (let i = 0; i < questions.length; i++) {
    const btn = questions[i].querySelector('button');

    btn.addEventListener('click', () => {
       

        for (let j = 0; j < questions.length; j++) {
            if(questions[j] !== questions[i]){
                questions[j].classList.remove('opened');
            }
        }

        questions[i].classList.toggle('opened');

    });
    
}



