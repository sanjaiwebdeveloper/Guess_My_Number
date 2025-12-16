


/*console.log(document.querySelector('.message').textContent);

console.log(document.querySelector('.message').textContent );
document.querySelector('.number').textContent = 24;
document.querySelector('.score').textContent = 15;

document.querySelector('.guess').value = 17 ;
*/



// event handling //
const secretNumber = Math.trunc(Math.random() * 20) +1;
let score = 20;
let highscore = 0;
    

document.querySelector('.check').addEventListener
('click',function(){
   guess =  Number(document.querySelector('.guess').value);
   console.log(guess)
  
   
   
// guess is not a number 
    if(!guess){
        document.querySelector('.message').textContent = "No Number⛔"

        // guess is above 20 
    }else if(guess >20){
        document.querySelector('.message').textContent = "Enter Number Between 1 and 20✅";

// guess is correct number
    }else if(guess === secretNumber){
        document.querySelector('.message').textContent = "🎉Correct Number! ";
        document.querySelector('body').style.backgroundColor = '#60b347' ;
        document.querySelector('.number').style.width  = '25rem';
        document.querySelector('.number').style.width  = '20rem';
        document.querySelector('.number').textContent = secretNumber ;        
        

        if(score> highscore){
            highscore = score ;
            document.querySelector('.highscore').textContent = highscore ;  
        }
    } 



         //  guess is too high
         else if(guess > secretNumber){
        if(score>1){
            document.querySelector('.message').textContent = "💹 Too High! ";
            score--;
             document.querySelector('.score').textContent = score;
        }else{
            document.querySelector('.message').textContent = "💥You Lost the Game!";
            document.querySelector('.score').textContent = 0;
        }
  // guess is too low      
    }else if(guess < secretNumber){
        if(score>1){
            document.querySelector('.message').textContent = "⚜ Too Low!";
            score--;
            document.querySelector('.score').textContent = score;
        
        }else{
            document.querySelector('.message').textContent = "💥You Lost the Game!";
            document.querySelector('.score').textContent = 0;
        
        
            
        }
    }
}
)
        
// reset the game //
 
document.querySelector('.again').addEventListener
('click',function(){
    score = 20;
    Math.trunc(Math.random() * 20) +1;
    document.querySelector('.number').textContent = '?';
    document.querySelector('.score').textContent = score ;
  document.querySelector('.guess').value = '';
  document.querySelector('.message').textContent = "☢Start Guessing.....";
  document.querySelector('body').style.backgroundColor = '#222' ;
  document.querySelector('.number').style.width  = '20rem';
  document.querySelector('.number').style.width  = '15rem';
  document.querySelector('.highscore').textContent = 0;

})