const prompt = require('prompt-sync')();
function numberOfPetal(number1, number2){
	if(number1 % 2 == 0 && number2 % 2 != 0 || number2 % 2 == 0 && number1 % 2 != 0){
		return true
	}
		return false
}
function printSummary(result){
	console.log(`It is ${result} that they are in love`)
}
	
let number1 = Number(prompt("Enter your number of petals: "))
			
let number2 = Number(prompt("Enter her number of petals: "))
		printSummary(numberOfPetal(number1, number2))