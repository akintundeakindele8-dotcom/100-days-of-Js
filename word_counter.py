word = "Who doesnt love waffles"
wordCounter = 0
letter = 
for index in range(len(word) +1):
	if index == len(word) or word[index] == " ":
		if letter > 5:
			count += 1
print(wordCounter);			

