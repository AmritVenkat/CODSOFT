// Select display

const display = document.getElementById("display");

// Select every button

const buttons = document.querySelectorAll("button");

// Loop through every button

buttons.forEach(function(button){

    // Event Listener

    button.addEventListener("click", function(){

        const value = button.textContent;

        // Clear display

        if(value === "C"){

            display.value = "";

        }

        // Delete last character

        else if(value === "DEL"){

            display.value = display.value.slice(0,-1);

        }

        // Calculate answer

        else if(value === "="){

            try{

                display.value = eval(display.value);

            }

            catch{

                display.value = "Error";

            }

        }

        // Otherwise add value to display

        else{

            display.value += value;

        }

    });

});