const containerIDcolour = document.getElementById("colour-code")
const container = document.getElementById("options-container")
const scoreContainer = document.getElementById("score")
let rendomColour = null
let score = 0

function generateRandomNumber(min,max){
  return min + Math.floor(Math.random()*(max-min +1 ))

}
function generateRandomColour(){
  const red = generateRandomNumber(0,225)
  const green = generateRandomNumber(0,225)
  const blue = generateRandomNumber(0,255)
  return `rgb(${red}, ${green}, ${blue})`
}
function incrementScore(){
  score += 1;
  //scoreContainer.innerText = score
  
}
function validateResult(el){
  const selectedColor = el.target.style.backgroundColor
  if(selectedColor == rendomColour){
    incrementScore()
  }else{ 
    score = 0
  }
  window.localStorage.setItem("score",score)
  startGame()

}
 function startGame(){
    score = Number(window.localStorage.getItem('score') )?? 0 
    scoreContainer.innerText = score

  container.innerHTML = null
  rendomColour = generateRandomColour();
  containerIDcolour.innerText = rendomColour;
  const ansIndex = generateRandomNumber(0,5)

for( let i = 0;i<6;i++){
  const div = document.createElement('div')
  div.addEventListener('click',validateResult)
  div.style.backgroundColor = i ===  ansIndex ? rendomColour : generateRandomColour()
  container.append(div)

}
 }
 window.addEventListener(`load`,() =>startGame())
