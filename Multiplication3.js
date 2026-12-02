const prompt = require('prompt-sync')();
let listOfNumber = []
let sortedListOfNumber = []
let number = ""
let counter = 0
let sum = 0
let sort = 0
let orderedNumber = []
let largest = 0
while(number != "Done"){
	
	let number = prompt('Enter a number or type done to end: ')
	if(number == "Done" || number == "done" ){
		break
	}
	else if(number == "" || number == " "){	
		continue
	}
	//else if(number == char){
		//continue
	//}
	listOfNumber[counter] = number
	counter ++
	sum += counter

	}
	

	for(let index = 0; index < listOfNumber.length; index++){
		listOfNumber[index] *= 2
	}
	for(let index = 0; index < listOfNumber.length - 1; index++){
		for(sort = 0; sort < listOfNumber.length - 1 - index ; sort++){
			if(number[sort] > number[sort + 1]){
				let heldNumber = number[sort]
			}
			
		}
	}
}
sum = sum * 2
let mean = (sum / counter) 
console.log(listOfNumber)
console.log(`The sum is ${sum}`)
console.log(`The mean is ${mean}`)

	