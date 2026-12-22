const prompt = require('prompt-sync')();

const airPlaneSeats = new Array(10)
for(let index = 0; index < 10; index++){
	airPlaneSeats[index] = false
}
let multipleInputs = true
while(multipleInputs == true){
	let userSeatChoice = displayMenu()
	let seatOutput = seatAssignment(userSeatChoice)
	if(seatOutput == true){
		continue
	}
	else if(seatOutput == false){
		console.log("Next flight leaves in 3 hours")
		break
	}
	else{
		console.log(seatOutput)
	}
	multipleInputs = multipleBookings()
}
	
console.log(" Alright thank you for using us")




function displayMenu(){
	console.log("====== Welcome to Emirates Airline ======\nPlease type 1 for FirstClass\nPlease type 2 for SecondClass")
	let userSeatChoice = Number(prompt("Which option do you choose: "))
	return userSeatChoice
}



function seatAssignment(userSeatChoice){
	if(userSeatChoice == 1){
		let firstClassOutput = firstClass(userSeatChoice)
		return firstClassOutput
	}
	else if(userSeatChoice == 2){
		let secondClassOutput= secondClass(userSeatChoice)
		return secondClassOutput
	}
	else {
		return seatAssignment(userSeatChoice)
	}
}


function firstClass(userSeatChoice){
	switch(userSeatChoice){
    		case 1:{ 
			console.log("Welcome to First class")
               		for(let index = 0; index < 5; index++){
                    		if(airPlaneSeats[index] == false){
                        		airPlaneSeats[index] = true
                         		return "Congratulations You are in the First class\nYou would be assigned the seat No " + (index+1)
                         		break
                         	}
                    		else{
                    			if(index != 4){
                        		continue
                        		}
                    			else{
                        			console.log("Sorry there are no available seats for First class")
     						while(true){  
 							let firstInput = prompt("Would it be acceptable by you to be assigned to Economy class(yes/no)?: ")  
 							if(firstInput.toLowerCase() == "yes"){
   								let userSeatChoice = displayMenu()
   								return true
   							}
   							else if(firstInput.toLowerCase() == "no"){
  								return false
  							}
  							else{
  								console.log("Invalid Input\nTry again.")
  								continue
  							}
    						} 
       					}
        			}
                
        		}
        	        
        	}
	}
}
        
                
                
                
function secondClass(userSeatChoice){
	switch(userSeatChoice) {
     		case 2:{
                	console.log("Welcome to Economy class")
               		for(let index = 5; index < 10; index++){
                    		if(airPlaneSeats[index] == false) {
                    			airPlaneSeats[index] = true
                        		return "Congratulations You are in the Economy class\nYou would be assigned the seat No " + (index+1)
                         	}
                    		else {
                    			if(index != 9){
                        			continue
                        		}
                    			else{
                        			console.log("Sorry there are no available seats for Economy class")
     						while ( true){  
 						let firstInput = prompt("Would it be acceptable by you to be assigned to First class (yes/no)?: ") 
 						if(firstInput.toLowerCase() == "yes"){
							let userSeatChoice = displayMenu()
							return true
   						}
						else if(firstInput.toLowerCase() == "no"){
  							return false 
  						}
  						else{
  							console.log("Invalid Input\nTry again.")
  							continue
  						}
					} 
       				}
        		}
                
        	}
                
        }
}
/*function invalidSeatArrangment(userSeatChoice){
	switch(userSeatChoice){
		default:{ 
			console.log("Invalid Input")
		}
	return seatAssignment(userSeatChoice)
	}
}*/
function multipleBookings(){
	let bookings = prompt("Do you wish to close the whole program type yes or no: ")
	if(bookings.toLowerCase() == "no"){
   		return true
   	}
   	else if(bookings.toLowerCase() == "yes"){
  		return false
  	}
  	else{
  		console.log("Invalid option")
  		return true
  	}
}
}
