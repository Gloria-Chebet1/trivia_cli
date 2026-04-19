const readline = require("readline");


const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});


const questions = [
  {
    question: "Which dissolves in water?",
    options: ["A. Sugar", "B. Sand", "C. Flour", "D. Pebbles"],
    answer: "A"
  },
  {
    question: "Which color is not on the rainbow?",
    options: ["A. Indigo", "B. Green", "C. Pink", "D. Yellow"],
    answer: "C"
  },
  {
    question: "Who is the head of the country?",
    options: ["A. Governor", "B. President", "C. Prime Minister", "D. Chief"],
    answer: "B"
  }
];


function askQuestionWithTimer(qObj, timeLimit = 10) {
  return new Promise((resolve) => {
    console.log("\n" + qObj.question);

    
    qObj.options.map(opt => console.log(opt));

    let timeLeft = timeLimit;

    process.stdout.write(` Time left: ${timeLeft}s\r`);

    
    const countdown = setInterval(() => {
      timeLeft--;
      process.stdout.write(` Time left: ${timeLeft}s\r`);

      if (timeLeft <= 0) {
        clearInterval(countdown);
        console.log("\n Time's up!");
        rl.pause(); 
        resolve(null);
      }
    }, 1000);

    
    rl.question("\nYour answer (A/B/C/D): ", (answer) => {
      clearInterval(countdown);
      resolve(answer.toUpperCase());
    });
  });
}


async function startGame() {
  console.log(" Welcome to the Trivia CLI Game!");
  console.log("Press ENTER to start...");

  await new Promise(resolve => rl.question("", resolve));

  let score = 0;
  let results = [];

  
  for (let i = 0; i < questions.length; i++) {
    let userAnswer = await askQuestionWithTimer(questions[i], 10);

    let isCorrect = userAnswer === questions[i].answer;

    results.push(isCorrect);

    
    if (userAnswer === null) {
      console.log(" No answer given.");
      console.log("Correct answer: " + questions[i].answer);
    } else if (isCorrect) {
      console.log(" Correct!");
      score++;
    } else {
      console.log(" Incorrect!");
      console.log("Correct answer: " + questions[i].answer);
    }
  }

  
  const totalCorrect = results.reduce((acc, curr) => curr ? acc + 1 : acc, 0);

  console.log("\n GAME OVER!");
  console.log(`Score: ${totalCorrect}/${questions.length}`);

  
  if (totalCorrect === questions.length) {
    console.log(" Excellent performance!");
  } else if (totalCorrect >= questions.length / 2) {
    console.log(" Good job!");
  } else {
    console.log(" Keep practicing!");
  }

  rl.close();
}



startGame();
