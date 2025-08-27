const images = [
  {
    src:"image/flower.jpg",
    answer:"Flower",
    hint:"It blooms with beauty and spreads fragrance in spring."
  },
  {
    src:"image/cloud.jpg",
    answer:"Cloud",
    hint:"It brings shade, rain and shapes to bream to dream about."
  },
  {
    src:"image/sunset.jpg",
    answer:"Sunset",
    hint:"The sun's way of saying goodbye."
  },
]

let currentIndex = 0;
let score = 0;

const scoreEl = document.getElementById("score");
const myImageEl = document.getElementById("myImage");
const guessInputEl = document.getElementById("guessInput");
const messageEl = document.getElementById("message");
const hintTextEl = document.getElementById("hintText");
const nextBtn = document.getElementById("nextBtn");
const guessBtn =  document.getElementById("guessBtn");
const showHintBtn =  document.getElementById("showHint")


function showImage(){
  const current = images[currentIndex];
  myImageEl.src = current.src;
  myImageEl.style.filter = "blur(15px)";
  guessInputEl.value = "";
  messageEl.textContent = "";
  hintTextEl.textContent = "";
  nextBtn.style.display = "none";
  showHintBtn.style.display = "inline-block";
}

function checkGuess(){
  const userGuess = guessInputEl.value.trim().toLowerCase();
  const correctAns = images[currentIndex].answer.toLowerCase();

  if(userGuess === correctAns){
    myImageEl.style.filter = "blur(0px)";
    messageEl.textContent = "Correct!";
    messageEl.style.color = "green";
    score++;
    scoreEl.textContent = score;
    nextBtn.style.display = 'inline-block';
    showHintBtn.style.display = "none";
    hintTextEl.textContent = "";
  }
  else{
    messageEl.textContent = "incorrect, try again.";
    messageEl.style.color = "red";
  }
}

function showHint(){
  hintTextEl.textContent = images[currentIndex].hint;
}

function nextImage(){
  currentIndex++;
  if(currentIndex < images.length){
    showImage();
  }
  else{
    messageEl.textContent = "Game Over ! Final Score : " + score;
    myImageEl.style.filter = "blur(0px)";
    guessInputEl.style.display = "none";

  guessBtn.style.display = "none";
   showHintBtn.style.display = "none";
    nextBtn.style.display = "none";
  }
}

window.onload = showImage();