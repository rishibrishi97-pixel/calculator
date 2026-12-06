
function add(value) {
    document.getElementById("display").value += value;
}

function calculate() {
    let x = document.getElementById("display").value;

    try {
        if (!/^[0-9+\-*/. ]+$/.test(x))
            throw new Error();

        document.getElementById("display").value = eval(x);
    }
    catch {
        document.getElementById("display").value = "Error";
    }
}

function clearDisplay() {
    document.getElementById("display").value = "";
}
