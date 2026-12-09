const prompt = require('prompt-sync')();
function getInput(numberOfStudents, numberOfQuizes){
	let students = new Array(numberOfStudents)
	for(let index = 0; index < numberOfStudents; index++) {
    		students[index] = new Array(numberOfQuizes)
	}
	let student = 1
	let quizes = 1
	for (let row = 0; row < students.length; row++){
    		console.log("-----Student" + student + "-----")
    		for (let column = 0; column < students[row].length; column++) {
        		students[row][column] = Number(prompt("Score for Quiz " + quizes + " : "))
        		quizes += 1
    		}
    		student += 1
    		quizes = 1
    	}
	return students
}
function getOutput(student, numberOfStudents, numberOfQuizes){
	console.log("========== QUIZ GRADE REPORT ==========")

	for(let column = 0; column <= student[0].length; column++){
		if(column == 0){
			console.log("STUDENT\t")
		}
		else{
			console.log("QZ"+column)
		}
	}
	console.log("\nAVG\t")
	let results = 0
	for (let row = 0; row < student.length; row++) {
    		console.log("\nStudent " + (row +1)+ "\t")
		for(let column = 0; column < student[row].length; column++) {
   			console.log(student[row][column] + "\t")
   			results += student[row][column]
   		}
		console.log((results/numberOfQuizes) + "\t")
		results = 0
   	}
}


function getAverage(student, numberOfStudent, numberOfQuizes){
	console.log("\n---------------------------------------")
	let sum = 0
	let largest = 0
	let count = 0
	for(let column = 0; column < numberOfQuizes; column++){
		if(column == 0){
		console.log("\nQuiz averages:")
		}
		for (let row = 0; row < student.length; row++) {
			sum += student[row][column] 
		}	
		let average = (sum/numberOfStudents)
		if(average > largest) {
			largest = average
			count = column
		}
		console.log("   QZ" + (column+1) + ": " + average)
		average = 0
	}
	console.log("\n")
	console.log("Best quiz: Quiz" + (count+1) + " (" + largest +")") 
}

let numberOfStudents = Number(prompt("Enter number of students: "))
let quizes = Number(prompt("Enter number of Quizes for each student: "))
getInput(numberOfStudents, quizes)
getOutput(getInput(numberOfStudents, quizes), numberOfStudents, quizes)
getAverage(getInput(numberOfStudents, quizes), numberOfStudents, quizes)