const prompt = require('prompt-sync')();
process.on('SIGINT', () => process.exit());

function callMainMenu(){
	while(true){
      		console.log(`
      
 =========== Welcome to Nokia 5510 Menu Manual ==========
Press:
1 for Phone Book 
2 for Message
3 for Chat
4 for Call register
5 for Tones
6 for Settings
7 for Call Divert
8 for Music
9 for Games
10 for Calculator
11 for Reminder
12 for Clock
13 for Profile
14 for Service
15 for Sim Services
16 for Exit process
`)
		let startingMenu = Number(prompt("Select an option: "))
		switch(startingMenu){
    			case 1 : {
      				callPhoneBook();
    			}
    			case 2 : {
      				callMessage();
    			}
    			case 3 : {
    			  	callChat();
    			}
    			case 4 : {
     				callCallRegister();
  			}
  			case 5 : {
   				callTone();
  			}
  			case 6 : {
				    callSetting();
  			}
			case 7 : {
				    callCallDivert();
  			}
			case 8 : {
    				callMusic();
  			}
   			case 9 : {
    				callGame();
  			}
   			case 10 : {
    				callCalculator();
  			}
			case 11 : {
   				callReminder();
  			}
  			case 12 : {
    				callClock();
  			}
  			case 13 : {
   	 			callProfile();
  			}
  			case 14 : {
   				callService();
  			}
   			case 15 : {
    				callSimService();
  			}
 			case 16 :{
  				console.log("Thank You for Choosing Nokia");
  				break;
  			}
  			default: {
  				console.log("Invalid number");
  				break;
  			}
		}
	}
}

console.log(callMainMenu())
function callPhoneBook(){
	while(true){
      		console.log(`
      ==========Phone Book Menu==========
 In this menu, you can manage the names and phone numbers in the phone and the SIM card
Press:
        1. Search
        2. Service No
        3. Add name
        4. Erase
        5. Edit
        6. Copy
        7. Assign Tone
        8. Send b'card
        9.Options - Memory in use
        10. Options - Type of view
        11.Options - Memory status
        12. Speed dials
        13. Voice Tags
        14. Back to Main Menu...
`)
let phoneBookMenuSection = Number(prompt("Enter a section number: ")); 
	switch (phoneBookMenuSection){
        	case 1:{
                	console.log(":Search: No Sim Inserted");
			break
                }
            	case 2:{
                	console.log("Service Nos: No sim inserted");
			break
                }
            	case 3:{
                	console.log("Add name: You can save a name and phone number in the phone book.");
			break
                }
            	case 4:{
                	console.log("Erase: You can delete names and phone numbers from the selected phone book one by one or all at once.");
			break
                }
            	case 5:{
                	console.log("Edit: You can modify the names and phone numbers saved in the phone book. Scroll to the desired name or phone number, and press.");
			break
                }
            	case 6:{
                	console.log("Copy:You can copy or move names and phone numbers from the phone to the SIM card (or vice versa) one by one or all at once.");
			break

                }
            	case 7:{
                	console.log("Assign tone: You can set the phone to play the desired ringing tone when you receive a call from a particular phone number. Scroll to the caller's name or phone number, press (Assign), and select the desired ringing tone.");
			break

                }
            	case 8:{
                	console.log("Send b'card: You can send a name and phone number ('business card') as a text message to a compatible phone.");
			break

                }
            	case 9:{
                	console.log("Options - Memory in use: You can select whether the names and phone numbers are saved in your phone or the SIM card. Note that when you change the SIM card, the SIM card option is automatically selected.");
			break

                }
            	case 10:{
               		console.log("Options - Type of view: You can select the way the saved phone numbers and names are displayed.");
			break

               	}
            	case 11:{
               		console.log("Options - Memory status: Shows how many names and phone numbers can still be saved and are currently saved in the phone and the SIM card.");
			break

               	}
            	case 12:{
                	console.log("Speed dials: You can set the desired number key (2 to 9) to work as a speed dialing key. Scroll to the desired key, press (Assign), and select a name or phone number.");
			break

                }
            	case 13:{
                	while(true){
                		console.log(`
                                  ========== Voice tags==========
                 You can dial a phone number by saying one or more words that you have attached to it as a 'voice tag' The voice tag can be, for example, a name, and you can record a voice tag to eight phone numbers in the phone book. You can also listen to, change, or erase the recorded voice tag.
                 1 to record a voice tag
                 2 to make a call using a voice tag
                 3 to return to Phone book menu
                 `)
				let voiceTagSelection = Number(prompt("Select an option: "))
                 		switch(voiceTagSelection){
                 			case 1 :{
                 				console.log("Insert Sim Card");
						break
                 			}
                 			case 2 :{
                 				console.log("Insert Sim Card");
						break
                 			}
                 			case 3 :{
                   				console.log("Returning to Phone Book Menu....");
                  				callPhoneBook();
                  				return;
                	 		}
                 			default :{
                 				console.log("Invalid Entry...Try Again");
                 				return;
                 			}
                 		}
                 	
                	}
                }
            	case 14:{
               		console.log("Returning to main menu...");
                	callMainMenu();
                	return;
              	}
        	default:{
          		console.log("Invalid Entry...Try Again");
              	} 
    
    		}
	} 
}
  
function moreMessageOption(){
	while(true){
		console.log(`
                                  ========== Reading a text message ==========
                                              
               You can write and send multi-part text messages of almost up to three ordinary text messages in length (network service). Invoicing is based upon how many ordinary messages are needed for any multi-part message.
                 1 to read a message
                 2 to move to next section of messages
                 3 for more message options
                 4 to return to Message menu
                 `)
		let moreMessageOptionSelection = Number(prompt("Select an option: "))
		switch(moreMessageOptionSelection){
                	case 1 :{
                 		console.log("No message to erase");
                 	}
                 	case 2 :{
                  		console.log("No message to reply");
                 	}
                  	case 3 :{
                  		console.log("No message to chat");
                 	}
                  	case 4 :{
                  		console.log("No message to edit");
                 	}
                  	case 5 :{
                  		console.log("No number to use");
                 	}
                  	case 6 :{
                  		console.log("No message to reply");
                 	}
                  	case 7 :{
                  		console.log("No message to reply");
                 	}
                  	case 8 :{
                  		console.log("Returning to Reading text menu...");
                  		return;
             		}
                  	default :{
                  		console.log("No message to reply");
                  		return;
                 	}
                 }
	}
}

function callMessage(){
	while(true){
		console.log(`
            ========== Message Menu ==========
            Press:
            1 for Write messages
            2 for Inbox
            3 for Outbox
            4 for Picture Message
            5 for Temples
            6 for Smileys
            7 for Message setting
            8 for Info service
            9 for Voice mailbox number
            10 for Service command editor
            11 for return to main menu
              `)
      
      
         	let messageSection = Number(prompt("Select an option: "))
       		switch (messageSection){
        		case 1:{
                		while(true){
                			console.log(`
                                  ========== Writing and sending  ==========
                                               a text message
               You can write and send multi-part text messages of almost up to three ordinary text messages in length (network service). Invoicing is based upon how many ordinary messages are needed for any multi-part message.
                 1 to write a message
                 2 to send a message
                 3 to return to Message menu
                 `)
                
                                
                			let writingMessageSelection = Number(prompt("Select an option: "))
                 			switch(writingMessageSelection){
                 				case 1 :{
                 					console.log("Insert Sim Card");
							break
                 				}
                 				case 2 :{
                 					console.log("Insert Sim Card");
							break
                 				}
               					case 3 :{
							console.log("Returning to Message Menu....");
                					callMessage();
                  					return;
                 				}
                 				default :{
                 					console.log("Invalid Entry...Try Again");
                 					return;
                				}
                 			}
                 		}
                	}
            		case 2:{
                		while(true){
                			console.log(`
                                  ========== Reading a text message ==========
                                              
               You can write and send multi-part text messages of almost up to three ordinary text messages in length (network service). Invoicing is based upon how many ordinary messages are needed for any multi-part message.
                 1 to read a message
                 2 to move to next section of messages
                 3 for more message options
                 4 to return to Message menu
                `)	
                	
                      	
                			let writingMessageSelection = Number(prompt("Select an option: "))
                 			switch(writingMessageSelection){
                 				case 1 :{
                 					console.log("No message to read");
                 				}
                 				case 2 :{
                  					console.log("No message to read");
                 				}
                 				case 3 :{
                 					moreMessageOption();
                 				}
                 				case 4 :{
                  					console.log("Returning to Message menu...");
                  					callMessage();
                  					return
                  				}
                  				default :{
                  					console.log("Wrong input...Try Again");
                  					return
                  				}	
                 	
               	 			}
                		}
                	}
            		case 3:{
               			while(true){
                			console.log(`
                                  ========== Picture messages ==========
                                              
              :You can send and receive text messages that contain pictures (network service). Note that Each picture message is made up of several text messages. Therefore, sending one picture message may cost more than one text message. 
              :Since picture messages are saved in the phone, you cannot view them if you use the SIM card with another phone.
                 1 to view received picture message
                 2 to send picture message
                 3 to return to Message menu
                 `)
                
                                
                			let pictureMessageSelection = Number(prompt("Select an option: "))
                 			switch(pictureMessageSelection){
                 				case 1 :{
                 					console.log("No picture to view");
                 				}
                 				case 2 :{
                  					console.log("No picture to send");
                 				}
                 				case 3 :{
                  					console.log("Returning to Message menu...");
                 					callMessage();
                 					return
                 				}
                 				default :{
                 					console.log("Wrong input...Try Again");
                 					return
                 				}
                  			}
                 		}
                	}
                
            		case 4:{
               			while(true){
                			console.log(`
                                  ========== Template ==========
                                              
              You can view, edit or erase the template that can be used to write a message
                              1 to go back
                 `)
                			let templateSelection = Number(prompt("Select an option: "))
                 			switch(writingMessageSelection){
                				case 1 :{		
                  					console.log("Returning to Message menu...");
                  					callMessage();
                  					return
                  				}
                  				default :{
                  					console.log("Wrong input...Try Again");
                  					return
                  				}
                 
                			}
                		}
                	}
            		case 5:{
              			while(true){
               				console.log(`
                                  ========== Message settings ==========
                                              
             This phone offers two kinds of message sets:
                 1 for set 1
                 2 for Common
                 3 to return to Message menu
                 `)	
					let messageSettingSelection = Number(prompt("Select an option: "))
                 			switch(messageSettingSelection){
                 				case 1 :{
                 					while(true){
                						console.log(`
                                  ========== Set one ==========
                                              
             A set is a collection of settings needed for sending text and picture messages:
                 1 for message centre number
                 2 to send message as
                 3 to verify message
                 4 to return to Message menu
                 `)	
								let setOneSelection = Number(prompt("Select an option: "))
                 						switch(setOneSelection){
                 							case 1 :{
                 								console.log("No Sim card inserted");
                 							}
                 							case 2 :{
                   								console.log("No Sim card inserted");
                 							}
                 							case 3 :{
                   								console.log("No Sim card inserted");
               		
                 							}
                  							case 4 :{
                   								console.log("Returning to Message Menu....");
                 								callMessage();
                 								return
                 								}
                 							default :{
                  								console.log("Wrong input...Try Again");
                 								return
                	
                 							}
								}
							}
						}
                 				case 2 :{
                 					while(true){
                  						console.log(`
                                  ========== Common ==========
                                              
            The settings in this submenu apply to all text that you send, irrespective of the chosen set:
                 1 for Delivery report
                 2 to reply via same centre
                 3 for character support
                 4 to return to Message menu
                 `)	
                	
                	
                	
                						let setTwoSelection = Number(prompt("Select an option: "))
                						switch(setTwoSelection){
                 							case 1 :{
                 								console.log("No Sim card inserted");
                 							}
									case 2 :{
                  								console.log("No Sim card inserted");
                 							}
                 							case 3 :{
                   								console.log("No Sim card inserted");
               
               	  							}
                  							case 4 :{
                   								console.log("Returning to Message Menu....");
                 								callMessage();
                 								return
                 							}
                 							default : {
                 								console.log("Wrong input...Try Again");
                 								return
                 							}
                 						}
                 					}
                 				}
                 				case 3 :{
							console.log("Returning to Message menu...");
                 					callMessage();
                 					return
                 				}
                 				default :{
                  					console.log("Wrong input...Try Again");
                 					return
                 				}
                  			}
                 		}
                	
                	}
			case 6:{
               			while(true){
                			console.log(`
                                  ========== Info service ==========
                                              
              With this network service, you can receive messages on various topics from networks. For more detail contact service provider.
              1 to go back to Message menu
                 `)	
					let infoServiceSelection = Number(prompt("Select an option: "))
                 			switch(infoServiceSelection){
                 				case 1 :{
                  					console.log("Returning to Message menu...");
                 					callMessage();
                 					return
                 				}
                 				default :{
                  					console.log("Wrong input...Try Again");
                 					return
                 				}
                  			}
                 		}
            		
                	
                	}
            		case 7:{
              			while(true){
              				console.log(`
                                  ========== Voice mailbox number ==========
                                              
              You can save the phone number of your voice mailbox(Network service).
              1 to go back to Message menu
                 `)	
                                	let voiceMailBoxSelection = Number(prompt("Select an option: "))
                 			switch(voiceMailBoxSelection){
                 				case 1 :{
                  					console.log("Returning to Message menu...");
                 					callMessage();
                 					return
                 				}
                 				default :{
                  					console.log("Wrong input...Try Again");
                 					return
                 				}
                  			}
                 		}
                	}
            		case 8:{
                 		while(true){
              				console.log(`
                                  ========== Service command editor ==========
                                              
              You can send services request to your service provider.
              1 to go back to Message menu
                 `)	
                	
               		
                	
                			let serviceCommandSelection = Number(prompt("Select an option: "))
                 			switch(serviceCommandSelection){
                 				case 1 :{
                  					console.log("Returning to Message menu...");
                 					callMessage();
                 					return
                 				}
                 				default :{
                  					console.log("Wrong input...Try Again");
                 					return
                 				}
                  			}
                 		}
                	}
			case 11:{
				console.log("Returning to Message menu...");
                 		callMainMenu();
                 		return

			}
		}
	}
}
function callChat(){
console.log(`
            ========== Chat Menu ==========
      You can have a conversation with another person using text messages.
            Press:
          1 for return to main menu
              `)
      
      
          let chatSection = Number(prompt("Select an option: "))
          switch(moreMessageOptionSelection){
                 case 1 :
                 console.log("Returning to Main Menu....");
                 callMainMenu()
                 return;
                 default :
                 
	}
}
function callRegister(){
 console.log(`
            ========== Call Register Menu ==========
            Press:
            1 for Missed calls
            2 for Received calls
            3 for Dialed numbers
            4 for Erase recent call lists
            5 for Show call lists
            6 for Show call costs
            7 for Call cost settings
            8 for Prepaid Credit
            9 for return to main menu
              `)
      
      
          let callRegisterSection = Number(prompt("Select an option: "))
}
function callTone(){
 console.log(`
            =========== Tones Menu ==========
            Press:
            1 for Ringing tone
            2 for Ringing volume
            3 for Incoming call alert
            4 for Message alert tone
            5 for Keypad tones
            6 for Warning tones
            7 for Vibrating alert
            8 for Screen saver
            9 for return to main menu
              `)
      
      
          let toneSection = Number(prompt("Select an option: "))
}
function callSetting(){
  console.log(`
            ========== Settings Menu ==========
            Press:
            1 for Call settings
            2 for Phone setting
            3 for Security settings
            4 for Restore factory settings 
            5 for return to main menu
              `)
      
      
          let settingSection = Number(prompt("Select an option: "))
}
function callDivert(){
 console.log(`
            =========== Call Divert Menu =========
            Press:
            1 for return to main menu
              `)
      
      
          let callDivertSection = Number(prompt("Select an option: "))
}
function callMusic(){
console.log(`
            ========== Music Menu ==========
            Press:
            1 for Music player
            2 for Radio
            3 for Recorder
            4 for Track list
            5 for return to main menu
              `)
      
      
          let musicSection = Number(prompt("Select an option: "))
}
function callGame(){
 console.log(`
            ========== Games Menu ==========
            Press:
            1 for Adjusting settings to all games
            2 for Starting a game and adjusting game-specific settings
            3 for Making a connection to WAP service of Club Nokia
            4 for Game keys
            5 for return to main menu
              `)
      
      
          let gameSection = Number(prompt("Select an option: "))
}
function callCalculator(){
console.log(`
            ========== Calculator Menu ==========
            Press:
            5 for return to main menu
              `)
      
      
          let calculatorSection = Number(prompt("Select an option: "))
}
function callReminder(){
 console.log(`
           =========== Reminder Menu ===========
            Press:
            5 for return to main menu
              `)
      
      
          let reminderSection = Number(prompt("Select an option: "))
}
function callClock(){
console.log(`
           =========== Clock Menu =============
            Press:
            1 for Alarm clock
            2 for Clock setting
            3 for Date setting
            4 for Stopwatch
            5 for Countdown timer
            6 for Auto update of date and time
            7 for return to main menu
              `)
      
      
          let clockSection = Number(prompt("Select an option: "))
}
function callProfile(){
console.log(`
            =========== Profile Menu ============
            Press:
            1 for return to main menu
              `)
      
      
          let profileSection = Number(prompt("Select an option: "))
}
function callService(){
console.log(`
            ========== Services Menu ===========
            Press:
            1 for return to main menu
              `)
      
      
          let serviceSection = Number(prompt("Select an option: "))
}
function callSimService(){
 console.log(`
            =========== Sim Services Menu ===========
            Press:
            1 for return to main menu
              `)
      
      
          let simServiceSection = Number(prompt("Select an option: "))
}