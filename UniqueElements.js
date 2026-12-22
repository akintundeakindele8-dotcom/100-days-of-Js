const numbers = [1,2,2,3,1]
let uniqueCounter = 0
const unique = []
for(let index = 0; index < numbers.length; index++){
	for(let index2 = 0; index2 < index; index++){
		if(numbers[index] == numbers[index2]){
			console.log(numbers[index])
			console.log(numbers[index2])
			break
		}
		if(index == index2){
			console.log(index)
			console.log(index2)

			uniqueCounter++
		}	
	}
		
			
}
for(let index = 0; index < numbers.length; index++){
	for(let index2 = 0; index2 < index; index++){
		if(numbers[index] == unique[index2]){
			break
		}
		if(index2 == index){
			console.log(index)
			console.log(index2)
			unique[index] = numbers[index]
				index ++	
				}
						
			}
		}
		
console.log(unique)