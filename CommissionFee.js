function collectonRate(numberOfDelivery){
	return (numberOfDelivery / 100.0) * 100.0
		
	}
function wage(numberOfDelivery){
	if(collectonRate(numberOfDelivery) >= 70){
		return collectonRate(numberOfDelivery) * 500 + 5000
	}
	else if(collectonRate(numberOfDelivery) >= 60){
		return collectonRate(numberOfDelivery) * 250 + 5000
	}
	else if(collectonRate(numberOfDelivery) >= 50){
		return collectonRate(numberOfDelivery) * 200 + 5000
	}
	else{
		return collectonRate(numberOfDelivery) * 160 + 5000
	}
	}

	function printSummary(numberOfDelivery, wage){
		console.log("For "+ numberOfDelivery +  " successful deliveries, the driver got " + wage +  " as pay. ");
	}

	printSummary(80, wage(80))
	printSummary(25, wage(25))		
		
	
