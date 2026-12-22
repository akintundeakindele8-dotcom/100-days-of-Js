const prompt = require('prompt-sync')();
let correctAnswer = 67
	let guessedNumber = Number(prompt("Guess a number: "))
		while(guessedNumber != correctAnswer){
			
			if(guessedNumber < 60){
				console.log("You are too low")
			}
			else if(guessedNumber > 67){
				console.log("You are too high")
			}
			else if(guessedNumber >= 60 && guessedNumber < 67 ){
				console.log("You are almost there")

			}			
			guessedNumber = Number(prompt("Guess a number: "))
				
			
		}
		if(guessedNumber == correctAnswer ){
				console.log("We have a winner!!!");
		}