const prompt = require('prompt-sync')();
let balance = 1000
	while(true){
	
console.log("	====================Welcome to NBS Banking====================")
console.log("				Banking near you		")
console.log("			Press					")
console.log("		1. Check balance			")
console.log("		2. Withdraw				")
console.log("		3. Deposit					")
console.log("		4. Exit					")
						
let menuNumber = Number(prompt("Enter a number: "))
				
			switch( menuNumber){
				case 1:
					console.log("You have a balance of #1000")
					break
				
				case 2:
					let withdrawAmount = Number(prompt("How much do you want to withdraw: "))
						
					if(balance >= withdrawAmount){
						balance = balance - withdrawAmount;
						console.log(`Withdrawal Successful....You have ${balance}`)
						
					}
					else{
						console.log("Insufficient Balance....Try Again")
					}
					break
				case 3:
					let depositAmount = Number(prompt("How much do you want to deposit: "))
						
						balance = balance + depositAmount;
					console.log(`Deposit successful, New balance is ${balance}`)
					break
				
				case 4:
					console.log("Thank you for banking with us!")
					return
				
				default:
				console.log("Invalid input....Try Again")
				
				
				
			}
		}
			
	
