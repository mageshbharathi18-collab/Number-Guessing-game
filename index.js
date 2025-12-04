const min=1;
const max=100;
const guess= document.getElementById("mylabel");
const submit= document.getElementById("mysubmit");
const result = document.getElementById("myp");
const answer = Math.floor((Math.random()* (max-min+1)+min));

let attempts=0;

submit.onclick= function(){

   
    let gue= Number(guess.value);

    
        if(isNaN(gue)){
            result.innerText= "Please enter a valid number";
            return;
        }
        else if(gue<min || gue>max){
            result.innerText= "Please enter a valid number";
            return;
        }
            attempts++;
            if(gue<answer){
            result.innerText= "TOO Low, Please try again";
            }
            else if(gue>answer){
            result.innerText= "TOO High, Please try again";
            }
            else{
            result.innerText=  `Correct! You took ${attempts} attempts `;    
            }
      
    
}