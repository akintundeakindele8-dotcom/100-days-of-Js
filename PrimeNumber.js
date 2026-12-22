const prompt = require('prompt-sync')();
let number = Number(prompt("Enter a number:"))
let counter = 0
for(let count = 1; count <= number; count++){
	if(number % count == 0){
		counter++;
				
	}
	
}
if(counter == 2){
	("It is a prime number");		
}
				
else{
	console.log("It is not a prime number");	
}	
for(let count2 = 1; count2 <= number; count2++){
	counter = 0;
	for(let count3 = 1; count3 <= count2; count3++){
		if(count2 % count3 == 0){
			counter++;
		}

	}

	if(counter == 2){
		console.log(`${count2}`);		
}

}
