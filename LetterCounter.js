const word = "Who doesnt love waffles"
let wordCounter = 0
let letter = 0
for(let index = 0; index < word.length; index++){
	if(index == word.length || word[index] == " "){
		letter++
		if(letter > 5){
			wordCounter++
		}
	}
}
console.log(wordCounter);			

