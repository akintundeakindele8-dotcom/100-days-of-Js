function toRollDie(){
	return Math.floor(Math.random() * 6) + 1
}

function getDieCombination(totalRolls) {
	const frequency = []
	for(let index = 0; index < 13; index++) {
		frequency[index] = 0
	}
	for(let roll = 0; roll < totalRolls; roll++) {
		const sum = toRollDie() + toRollDie()
		frequency[sum] = frequency[sum] + 1
	}
	return frequency
}
const frequency = getDieCombination(36_000_000)
console.log("Sum	Frequency")
for(let index = 2; index < 13; index++) {
	console.log(`${index} 	${frequency[index]}`)
}