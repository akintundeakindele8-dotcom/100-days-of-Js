function countingNegativeInegar(number){
	const number = [];
	int counter = 0;
	for(int index = 0; index < number.lenght; index++){
		if(number[index] < 0){
			counter++;	
		}
		return counter;
	}
		
	
}
	function printSummary(number){
		console.log(`There are ${number} number of negative elements`);
	}
	
printSummary(countingNegativeInegar({-1, 3, 4, 5,-5}));
	
