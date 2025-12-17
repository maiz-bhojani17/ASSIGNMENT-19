function calculate_percentage(){

    const total_marks = Number(document.getElementById("total-marks").value)
    const obtained_marks = Number(document.getElementById("obtained-marks").value)

    const percentage = (obtained_marks / total_marks) * 100

    let result = ""

    // if (obtained_marks > total_marks || obtained_marks < 0) {
    //     result = "Obtained marks must be less than or equal to total marks"
    // } 

    // else{
            switch (true) {
        case (percentage < 0 || percentage > 100):
            result = "Invalid Percentage"
            break;

        case (percentage >= 80):
            result = "A+ Grade"
            break;

        case (percentage >= 70):
            result = "A Grade"
            break;

            case (percentage >= 60):
            result = "B Grade"
            break;

            case (percentage >= 50):
            result = "C Grade"
            break;

                    case (percentage >= 40):
            result = "D Grade"
            break;
    
        default:
            result = "You are Failed"
            break;
    }

    const final_message = "Your percentage is " + percentage  + "% " + "| " + result
    document.getElementById("result").innerText = final_message
}