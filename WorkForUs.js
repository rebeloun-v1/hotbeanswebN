// JavaScript source code
function ValidateVacancyForm() {
    var valid = true;
    var firstName = document.getElementById("fname").value.trim();
    var lastName = document.getElementById("sname").value.trim();
    var yes = document.getElementById("ukResidentYes").checked;
    var no = document.getElementById("ukResidentNo").checked;
    var phone = document.getElementById("telNo").value.trim();
    var job = document.getElementById("JobType").value;

    // Clear previous error messages
    document.getElementById("fnameError").textContent = "";
    document.getElementById("sNameError").textContent = "";
    document.getElementById("ukResidentError").textContent = "";
    document.getElementById("telNoError").textContent = "";
    document.getElementById("JobTypeError").textContent = "";

    if (firstName === "") {
        document.getElementById("fnameError").textContent =
            "Please Enter Your First Name.";
        valid = false;
    }

    if (lastName === "") {
        document.getElementById("sNameError").textContent =
            "Please Enter Your Last Name.";
        valid = false;
    }

    if (!yes && !no) {
        document.getElementById("ukResidentError").textContent =
            "Please Select Yes Or No.";
        valid = false;
    }

    if (!/^\d{10,12}$/.test(phone)) {
        document.getElementById("telNoError").textContent =
            "Please Enter A Telephone Number Containing 10 To 12 Digits.";
        valid = false;
    }

    if (job === "") {
        document.getElementById("JobTypeError").textContent =
            "Please Select A Job Type.";
        valid = false;
    }

    return valid;
}