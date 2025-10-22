const myText = document.getElementById("myText");
const mySubmit = document.getElementById("mySubmit");
const resultScore = document.getElementById("resultScore");
let age;
mySubmit.onclick = function(){
 age = myText.value;
 age = Number(age);

 if(age >= 90){
    resultScore.textContent = `you are too old`;
 }
 else if(age >= 70){
    resultScore.textContent = `you are old , you need retirement`;
 }
 else if(age >= 45){
    resultScore.textContent = `you are in midstage`;
 }
 else if(age >= 30){
    resultScore.textContent = `you are mature to have a family`;
 }
 else if(age<=17){
    resultScore.textContent = `Time to build your future`;
 }
 else if(age >= 18){
    resultScore.textContent = `Remember, you are an adult`;
 }
 else if(age == 0){
    resultScore.textContent = `you are not yet born`;
 }
 else{
    resultScore.textContent = `you do not exist`;
 }
}