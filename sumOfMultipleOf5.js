function sumOfMultipleOf5(number){
	let sum = 0
	for(let numbers = number; numbers <= 100; numbers ++){
		if(numbers % 5 == 0){
			sum += numbers
			console.log(`${numbers}`)
			}
		}

		return sum
	}	
		console.log(sumOfMultipleOf5(1))