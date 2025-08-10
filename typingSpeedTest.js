const showText = document.querySelector("#showText");
const textArea = document.querySelector("#textArea");
const startBtn = document.querySelector("#startBtn");
const showScore = document.querySelector("#score");

let startTime, endTime, totalTime;

const sentences = [
  "sentence 1",
  "sentence 2",
  "sentence 3",
  "sentence 4",
  "sentence 5",
];

calculateSpeed = (totalTime) => {
  let totalWords = textArea.value.trim();
  let actualWords = totalWords === "" ? 0 : totalWords.split("").length;
  // console.log(actualWords);

  if (actualWords !== 0) {
    let typingSpeed = Math.round((actualWords / totalTime) * 60);

    console.log(typingSpeed);

    showScore.innerHTML = `Your typing speed is ${typingSpeed} words per minutes & you wrote ${actualWords} words & time taken ${totalTime} sec`;
  } else {
    showScore.innerHTML = `Your typing speed is 0 words per minutes & time taken ${totalTime} sec`;
  }
};

endTyping = () => {
  textArea.setAttribute("disabled", true);
  startBtn.innerText = "Start";

  let date = new Date();
  endTime = date.getTime();

  totalTime = (endTime - startTime) / 1000;

  calculateSpeed(totalTime);

  textArea.value = "";
  showText.innerText = "Click on start Button";
};

startTyping = () => {
  textArea.removeAttribute("disabled");
  startBtn.innerText = "Done";

  let randomSentence = sentences[Math.floor(Math.random() * sentences.length)];
  showText.innerText = randomSentence;

  let date = new Date();
  startTime = date.getTime();
};

startBtn.addEventListener("click", () => {
  switch (startBtn.innerHTML.toLowerCase()) {
    case "start":
      startTyping();
      showScore.innerText = "";
      break;

    case "done":
      endTyping();
      break;
  }
});
