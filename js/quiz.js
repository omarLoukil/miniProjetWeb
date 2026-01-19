const correctAnswers = {
    q1: 'a', // HTML = Hyper Text Markup Language
    q2: 'b', // CSS
    q3: 'b', // <a>
    q4: 'c', // React
    q5: 'c', // color
    q6: 'a', // Structured Query Language
    q7: 'b', // PHP
    q8: 'b', // POST
    q9: 'b', // Laravel
    q10: 'c' // console.log()
};

const questionsDetails = {
    q1: {
        question: "Que signifie HTML ?",
        correct: "Hyper Text Markup Language"
    },
    q2: {
        question: "Quel langage est utilisé pour styliser les pages web ?",
        correct: "CSS"
    },
    q3: {
        question: "Quelle balise HTML est utilisée pour créer un lien hypertexte ?",
        correct: "<a>"
    },
    q4: {
        question: "Quel est le framework JavaScript utilisé pour créer des interfaces utilisateur ?",
        correct: "React"
    },
    q5: {
        question: "Quelle propriété CSS est utilisée pour changer la couleur du texte ?",
        correct: "color"
    },
    q6: {
        question: "Que signifie SQL ?",
        correct: "Structured Query Language"
    },
    q7: {
        question: "Quel est le langage de programmation côté serveur le plus populaire ?",
        correct: "PHP"
    },
    q8: {
        question: "Quelle méthode HTTP est utilisée pour envoyer des données à un serveur ?",
        correct: "POST"
    },
    q9: {
        question: "Quel framework PHP est connu pour son architecture MVC ?",
        correct: "Laravel"
    },
    q10: {
        question: "Quelle est la fonction de JavaScript pour afficher un message dans la console ?",
        correct: "console.log()"
    }
};

// Écouter la soumission du formulaire
document.getElementById('quizForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    let score = 0;
    let totalQuestions = Object.keys(correctAnswers).length;
    let userAnswers = {};
    
    // Vérifier chaque réponse
    for (let question in correctAnswers) {
        const userAnswer = document.querySelector(`input[name="${question}"]:checked`);
        
        if (userAnswer) {
            userAnswers[question] = userAnswer.value;
            if (userAnswer.value === correctAnswers[question]) {
                score++;
            }
        } else {
            userAnswers[question] = null;
        }
    }
    
    // Calculer le pourcentage
    const percentage = (score / totalQuestions) * 100;
    
    // Afficher le résultat
    displayResult(score, totalQuestions, percentage, userAnswers);
});

function displayResult(score, total, percentage, userAnswers) {
    const resultDiv = document.getElementById('result');
    const scoreDiv = document.getElementById('score');
    const messageP = document.getElementById('message');
    const answersListDiv = document.getElementById('answersList');
    
    // Afficher le score
    scoreDiv.textContent = `${score}/${total}`;
    
    // Message personnalisé selon le score
    let message = '';
    if (percentage === 100) {
        message = '🎉 Parfait ! Vous maîtrisez parfaitement la programmation web !';
    } else if (percentage >= 80) {
        message = '👏 Excellent travail ! Vous avez de très bonnes connaissances !';
    } else if (percentage >= 60) {
        message = '👍 Bien joué ! Continuez à apprendre !';
    } else if (percentage >= 40) {
        message = '💪 Pas mal ! Il y a encore quelques concepts à réviser.';
    } else {
        message = '📚 Continuez à étudier, vous allez progresser !';
    }
    
    messageP.textContent = message;
    
    // Afficher la liste des réponses correctes
    let answersHTML = '<h3 style="color: var(--primary-color); margin-bottom: 1rem;">📋 Réponses correctes :</h3>';
    
    for (let question in correctAnswers) {
        const isCorrect = userAnswers[question] === correctAnswers[question];
        const detail = questionsDetails[question];
        const statusClass = isCorrect ? 'correct' : 'incorrect';
        const statusIcon = isCorrect ? '✓' : '✗';
        
        answersHTML += `
            <div class="answer-item">
                <p><strong>${detail.question}</strong></p>
                <p class="${statusClass}">${statusIcon} Réponse correcte : ${detail.correct}</p>
                ${!isCorrect && userAnswers[question] ? '<p style="color: #ef4444;">Votre réponse était incorrecte</p>' : ''}
                ${!userAnswers[question] ? '<p style="color: #f59e0b;">Vous n\'avez pas répondu à cette question</p>' : ''}
            </div>
        `;
    }
    
    answersListDiv.innerHTML = answersHTML;
    
    // Masquer le formulaire et afficher les résultats
    document.getElementById('quizForm').style.display = 'none';
    resultDiv.classList.add('show');
    
    // Scroll vers le haut pour voir le résultat
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}