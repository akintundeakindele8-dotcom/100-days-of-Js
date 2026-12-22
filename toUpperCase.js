function toUpperCase(name){
	word = ""
	

	for(let index = 0; index < name.length; index++){
		let letter = name.charCodeAt(index)
		if(letter >= 97 && letter <= 122){
			letter = letter - 32
			word += String.fromCharCode(letter)
		}
		else{
			word += String.fromCharCode(letter)
		}
	}
	return word
}
console.log(toUpperCase("the lord is good"))