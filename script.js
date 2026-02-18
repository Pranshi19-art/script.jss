function getHistory() {
    return document.getElementById("history-value").innerText;
}

function printHistory(num) {
    document.getElementById("history-value").innerText = num;
}

function getOutput() {
    return document.getElementById("output-value").innerText;
}

function printOutput(num) {
    if (num === "") {
        document.getElementById("output-value").innerText = "";
    } else {
        document.getElementById("output-value").innerText = getFormattedNumber(num);
    }
}

function getFormattedNumber(num) {
    // Allow showing "-" while user is starting a negative number
    if (num === "-") return "-";
    const n = Number(num);
    if (!Number.isFinite(n)) return "";
    return n.toLocaleString("en");
}

function reverseNumberFormat(num) {
    // Handles "" safely -> 0? We prefer NaN so we can detect empties
    if (num === "") return NaN;
    return Number(num.replace(/,/g, ""));
}

function isOperatorChar(ch) {
    return ch === "+" || ch === "-" || ch === "*" || ch === "/" || ch === "%";
}

/* ---------------- Operators ---------------- */
var operator = document.getElementsByClassName("operator");
for (var i = 0; i < operator.length; i++) {
    operator[i].addEventListener("click", function () {
        const op = this.id;

        if (op === "clear") {
            printHistory("");
            printOutput("");
            return;
        }

        if (op === "backspace") {
            var outputStr = reverseNumberFormat(getOutput());
            if (!Number.isNaN(outputStr)) {
                outputStr = outputStr.toString();
                outputStr = outputStr.substring(0, outputStr.length - 1);
                printOutput(outputStr);
            } else {
                // If output is empty, backspace can also trim history (optional)
                var h = getHistory();
                if (h) printHistory(h.substring(0, h.length - 1));
            }
            return;
        }

        var output = getOutput();
        var history = getHistory();

        // If output is empty and user presses "-" first, allow negative start
        if (output === "" && history === "" && op === "-") {
            printOutput("-");
            return;
        }

        // If output exists, append it to history before operator/equals
        if (output !== "") {
            var outputNum = reverseNumberFormat(output);
            if (!Number.isNaN(outputNum)) {
                history = history + outputNum;
            }
        }

        // If history ends with operator and user presses another operator, replace it
        if (history.length > 0 && isOperatorChar(history[history.length - 1]) && op !== "=") {
            history = history.substring(0, history.length - 1);
        }

        if (op === "=") {
            if (history === "") return;

            // If history ends with operator, trim it before eval
            if (isOperatorChar(history[history.length - 1])) {
                history = history.substring(0, history.length - 1);
            }

            try {
                var result = eval(history);
                printOutput(result);
                printHistory("");
            } catch (e) {
                printOutput("Error");
                printHistory("");
            }
        } else {
            // add operator and wait for next number
            if (history !== "" || output !== "") {
                history = history + op;
                printHistory(history);
                printOutput("");
            }
        }
    });
}

/* ---------------- Numbers ---------------- */
var number = document.getElementsByClassName("number");
for (var j = 0; j < number.length; j++) {
    number[j].addEventListener("click", function () {
        var current = getOutput();

        // If currently "Error", reset
        if (current === "Error") current = "";

        // Handle starting from "-" (negative number entry)
        if (current === "-") {
            printOutput("-" + this.id);
            return;
        }

        // Append digit (as string), then print (formatter will add commas)
        var currentNum = reverseNumberFormat(current);
        var newStr;

        if (Number.isNaN(currentNum)) {
            // empty output
            newStr = this.id;
        } else {
            newStr = currentNum.toString() + this.id;
        }

        // Avoid leading zeros like 00, 000 (optional)
        newStr = newStr.replace(/^0+(?=\d)/, "0");

        printOutput(newStr);
    });
}