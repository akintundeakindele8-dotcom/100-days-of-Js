const prompt = require('prompt-sync')();
let numberOfPeople = Number(prompt("Enter number of people to serve: "))
console.log("			==========Dinner Menu==========			")
console.log("Select a pizza size")
console.log("		Pizza size		Number of Slices	Price per box")
console.log("	      	1. Sapa Size			4		     2,500")
console.log("        	2. Small Money			6		     2,900")
console.log("        	3. Big Boys			8		     4,000")
console.log("	       	4. Odogwu			12		     5,200")
       
		
let pizzaSize = Number(prompt("Enter a size number: "))

	if(pizzaSize == 1){
			console.log("Sapa Size Selceted")
			let neededNumberOfBox = Math.ceil(numberOfPeople / 4 )
				console.log(`The number of boxes needed is ${neededNumberOfBox}`)
			let remainingBox = (neededNumberOfBox * 4) - numberOfPeople
				console.log(`The remaining boxes are ${remainingBox}`);
			let pricePerBox = neededNumberOfBox * 2500;
				console.log(`The price of the boxes are ${pricePerBox}`);
		}
		if(pizzaSize == 2){
			console.log("Small Money Selceted")
			let neededNumberOfBox = Math.ceil(numberOfPeople / 6 )
				console.log(`The number of boxes needed is ${neededNumberOfBox}`)
			let remainingBox = (neededNumberOfBox * 6) - numberOfPeople
				console.log(`The remaining boxes are ${remainingBox}`);
			let pricePerBox = neededNumberOfBox * 2900;
				console.log(`The price of the boxes are ${pricePerBox}`);
		}

		if(pizzaSize == 3){
			console.log("Big Boy Selceted")
			let neededNumberOfBox = Math.ceil(numberOfPeople / 8 )
				console.log(`The number of boxes needed is ${neededNumberOfBox}`)
			let remainingBox = (neededNumberOfBox * 8) - numberOfPeople
				console.log(`The remaining boxes are ${remainingBox}`);
			let pricePerBox = neededNumberOfBox * 4000;
				console.log(`The price of the boxes are ${pricePerBox}`);
		}

		if(pizzaSize == 4){
			console.log("Odogwu Selceted")
			let neededNumberOfBox = Math.ceil(numberOfPeople / 12 )
				console.log(`The number of boxes needed is ${neededNumberOfBox}`)
			let remainingBox = (neededNumberOfBox * 12) - numberOfPeople
				console.log(`The remaining boxes are ${remainingBox}`);
			let pricePerBox = neededNumberOfBox * 5200;
				console.log(`The price of the boxes are ${pricePerBox}`);
		}



