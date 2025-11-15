// Ex-1
function greet() {
    document.getElementById("head").innerHTML = "Welcome! to SatyaTech";
    document.getElementById("para").innerHTML = "Hi students! How are you";
}

//Ex-2
function message() {
    document.getElementById("root").innerHTML = "Welcome! to JavaScript";
}

//Ex-3 on onClick() event
function dollarToInrConversion() {
    //step-1: read the data from form field as i/p
    let dlr = document.getElementById("dollar").value;
    //step-2: perform operation/logic
    let inrValue = dlr * 88.3;
    //step-3: set the result to specific form field
    document.getElementById("inr").value = inrValue;
}

//Ex-4 on onInput() event
function fahrenheitToCelsius() {
    let fahrenheit = document.getElementById("fah").value;
    let celsius = (fahrenheit - 32) * 5 / 9;
    document.getElementById("cel").value = celsius;
}

//Ex-5 on onClick() event with disabled property
function addition() {
    let num1 = document.getElementById("num1").value;
    let num2 = document.getElementById("num2").value;
    // apply conversion for adding numbers - bydefault takes as string
    let n1 = parseInt(num1);
    let n2 = parseFloat(num2);
    let sum = n1 + n2;
    document.getElementById("result").value = sum;
}

//Ex-6 on onInput() event for two-way conversion

function usdToInr() {
    let usd = document.getElementById("usd1").value;
    let inrValue = usd * 88.7;
    document.getElementById("inr1").value = inrValue;
}
function inrToUsd() {
    let inr = document.getElementById("inr1").value;
    let usdValue = inr / 88.7;
    document.getElementById("usd1").value = usdValue;
}

//Ex-1 on onSubmit() event - This event submit form to the server
function validationForm() {
    let pName = docu
    ment.getElementById("pName").value.trim();  // trim()- used to remove spaces
    let pPrice = document.getElementById("pPrice").value.trim();
    let pCategory = document.getElementById("pCategory").value;
    let mfgDate = document.getElementById("mfgDate").value;
    let expDate = document.getElementById("expDate").value;
    let descr = document.getElementById("descr").value.trim();
    let price = parseInt(pPrice);

    //clear previous error messages
    document.getElementById("nameError").innerText = "";
    document.getElementById("priceError").innerText = "";
    document.getElementById("categoryError").innerText = "";
    document.getElementById("mfgError").innerText = "";
    document.getElementById("expError").innerText = "";
    document.getElementById("descrError").innerText = "";

    //validations
    if (pName === "") {
        document.getElementById("nameError").innerHTML = "Product Name is required";
        return false;   // if this field is not valid, return false, then form is not submitted to server
    }

    if (pPrice === "" || isNaN(price) || price < 0) {
        document.getElementById("priceError").innerHTML = "Product price is mandatory & positive value is required!";
        return false;
    }

    if (pCategory === "Select") {
        document.getElementById("categoryError").innerHTML = "Category is required!";
        return false;
    }

    if (mfgDate === "") {
        document.getElementById("mfgError").innerHTML = "MFG Date is required!";
        return false;
    }

    if (expDate === "") {
        document.getElementById("expError").innerHTML = "expiry Date is required!";
        return false;
    }

    if (mfgDate !== "" && expDate !== "" && expDate <= mfgDate) {
        document.getElementById("expError").innerHTML = "expiry Date is must be after mfg Date!";
        return false;
    }

    if (descr === "") {
        document.getElementById("descrError").innerHTML = "Description must be required!";
        return false;
    }


    let descrLength = descr.length;
    if (descrLength > 100) {
        document.getElementById("descrError").innerHTML = "Don't exceed more than 100 chars!";
        return false;
    }
    return true; // form data submitted to server, whenever return is true

}