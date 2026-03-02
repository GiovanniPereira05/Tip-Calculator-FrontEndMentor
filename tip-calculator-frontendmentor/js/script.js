const bill_input = document.getElementById("bill-input")
let bill_value = 0

const number_people_input = document.getElementById("number-people-input")
let number_people = 0

const tip_amount_display = document.getElementById("tip-amount-per-person")
const tip_total_display = document.getElementById("total-person")

function calculate() {
    if (number_people > 0) {
        const tipPerPerson = (bill_value * (tip_percentage / 100)) / number_people
        const totalPerPerson = (bill_value / number_people) + tipPerPerson

        tip_amount_display.innerText = "$" + tipPerPerson.toFixed(2)
        tip_total_display.innerText = "$" + totalPerPerson.toFixed(2)
    }
}

bill_input.addEventListener("input", () =>{
    bill_value = parseFloat(bill_input.value)
    calculate()
})


const tip_buttons = document.querySelectorAll("#select-tip button");
let tip_percentage = 0;

tip_buttons.forEach(button => {
    button.addEventListener("click", () => {

        const text = button.textContent.trim(); 

        if (text === "Custom") {

            const customValue = prompt("Enter custom tip percentage:");

            if (customValue !== null && customValue !== "" && !isNaN(customValue)) {
                tip_percentage = parseFloat(customValue);
            }


        } else {

            const value_tip_percentage = parseFloat(text.replace("%", ""));
            tip_percentage = value_tip_percentage;
            button.classList.add("selected")
        }

        calculate();
    });
});


number_people_input.addEventListener("input", () =>{
    number_people = parseFloat(number_people_input.value)
    calculate()
})


function reset() {
    tip_percentage = 0;
    number_people = 0;
    bill_value = 0;

    bill_input.value = "";
    number_people_input.value = "";


    tip_amount_display.innerText = "$0.00";
    tip_total_display.innerText = "$0.00";
}