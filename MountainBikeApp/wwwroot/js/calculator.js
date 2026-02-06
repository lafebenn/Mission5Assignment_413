// Calculator Logic
$(document).ready(function () {
    
    $("#btnCalculate").click(function () {

        // Get values from input boxes
        var hours = parseFloat($("#txtHours").val());
        var rate = parseFloat($("#txtRate").val());
        
        // We check if it is a number AND if it is greater than 0
        if (isNaN(hours) || hours <= 0) {
            alert("Please enter a valid, positive number of hours.");

            // Reset the total display
            $("#outputTotal").text("$0.00");

            // Exit the function so we don't calculate
            return;
        }

        // Calculate the total
        var total = hours * rate;

        // Display the result with 2 decimal places
        $("#outputTotal").text("$" + total.toFixed(2));
    });
});