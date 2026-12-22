const prompt = require('prompt-sync')();
function toSumPositive(number){
	let sum = 0
	let number = Number(prompt("Enter a number or 1: "))
		while(number != 0){
			lastNumber = number % 10  
			number	= (number - lastNumber) / 10 
			sum = sum + lastNumber 
		}
		if(sum > 9){
			toSumPositive(sum)
		}
	return sum
			