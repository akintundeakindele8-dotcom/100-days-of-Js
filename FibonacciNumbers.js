let previousnumber = 0
let beforePreviousNumber = 1
while(beforePreviousNumber < 100){
	console.log(beforePreviousNumber)
	let fibonacciNumber = previousnumber + beforePreviousNumber
	previousnumber = beforePreviousNumber
	beforePreviousNumber = fibonacciNumber
}
