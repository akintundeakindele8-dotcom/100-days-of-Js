function toPrintFirstLine(number){
	console.log("On the %d day of Christmas", number)
	console.log("My true love gave to me")
	}
function toPrintLyricSong(){
	const lyrics = ["A partridge in a pear tree", "Two turtle doves", "Three French hens", "Four calling birds", "Five golden rings", "Six geese a-laying", "Seven swans a-swimming", "Eight maids a-milking", "Nine ladies dancing", "Ten lords a-leaping", "Eleven pipers piping", "Twelve drummers drumming"]
		return lyrics;
	}
		
for(let index = 0; index < toPrintLyricSong().length;  index++){
	toPrintFirstLine(index + 1)
	for(let lyricIndex = 0; lyricIndex <= index;  lyricIndex++){
		console.log(toPrintLyricSong()[index - lyricIndex])
		
	}
	console.log()	
}		
	
