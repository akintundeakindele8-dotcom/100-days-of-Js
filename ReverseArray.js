const number = [1, 2, 3, 4, 5]
const reversedNumber = []
for(let index = 0; index < number.length; index++ ){
	//console.log(number[number.length-1-index])
	reversedNumber[index] = number[number.length - 1 - index]
	console.log(reversedNumber[index])
}