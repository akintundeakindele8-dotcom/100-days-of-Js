const prompt = require('prompt-sync')();				
let number = 0
while(number != 22){
	let number = Number(prompt("Enter a number between 1 - 15 or enter 22 to quit inputting: "))	
	if(number >= 1 && number <= 15){					
		console.log(`${number}:`)
		for(let star = 1; star <= number; star++){
			console.log("*".repeat(number))
		}
					
		console.log();
						
	}
}