const prompt = require('prompt-sync')();
function toSumPositive(number){
	let sum = 0
		while(number != 0){
			let lastNumber = Math.floor(number % 10) 
			sum += lastNumber
			number	= Math.floor(number / 10) 
			 
		}
		if(sum > 9){
			toSumPositive(sum)
		}
	return sum
}
let number = Number(prompt("Enter a number or 1: "))
console.log(toSumPositive(number))