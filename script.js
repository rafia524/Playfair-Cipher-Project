let keyMatrix = [];

function generateMatrix(key) {

    let alphabet = "ABCDEFGHIKLMNOPQRSTUVWXYZ";
    let letters = "";

    key = key.toUpperCase().replace(/J/g, "I");

    for (let char of key + alphabet) {

        if (/[A-Z]/.test(char) &&
            !letters.includes(char)) {

            letters += char;
        }
    }

    keyMatrix = [];

    for (let i = 0; i < 5; i++) {

        keyMatrix.push(
            letters.slice(i * 5, i * 5 + 5).split("")
        );
    }

    displayMatrix();
}
function displayMatrix() {

    let output = "";

    for (let row of keyMatrix) {

        for (let letter of row) {

            output += `<div class="cell">${letter}</div>`;

        }
    }

    document.getElementById("matrix").innerHTML = output;
}
function findPosition(letter) {

    for (let row = 0; row < 5; row++) {

        for (let col = 0; col < 5; col++) {

            if (keyMatrix[row][col] === letter) {

                return [row, col];

            }
        }
    }

    return null;
}
function prepareText(text) {

    text = text.toUpperCase()
               .replace(/J/g, "I")
               .replace(/[^A-Z]/g, "");

    let pairs = [];
    let i = 0;

    while (i < text.length) {

        let first = text[i];
        let second;

        if (i + 1 >= text.length) {

            second = first === "X" ? "Q" : "X";
            i++;

        } else if (first === text[i + 1]) {

            second = first === "X" ? "Q" : "X";
            i++;

        } else {

            second = text[i + 1];
            i += 2;

        }

        pairs.push(first + second);
    }

    return pairs;
}

function playfair(text, mode) {

    let pairs;

    if (mode === "encrypt") {

        pairs = prepareText(text);

    } else {

        text = text.toUpperCase()
                   .replace(/J/g, "I")
                   .replace(/[^A-Z]/g, "");

        if (text.length === 0 || text.length % 2 !== 0) {
            throw new Error(
                "Ciphertext must contain an even number of letters."
            );
        }

        pairs = [];

        for (let i = 0; i < text.length; i += 2) {

            pairs.push(text.substring(i, i + 2));

        }
    }

    let result = "";

    for (let pair of pairs) {

        let [r1, c1] = findPosition(pair[0]);
        let [r2, c2] = findPosition(pair[1]);

        if (r1 === r2) {

            let shift = mode === "encrypt" ? 1 : 4;

            result += keyMatrix[r1][(c1 + shift) % 5];
            result += keyMatrix[r2][(c2 + shift) % 5];

        } else if (c1 === c2) {

            let shift = mode === "encrypt" ? 1 : 4;

            result += keyMatrix[(r1 + shift) % 5][c1];
            result += keyMatrix[(r2 + shift) % 5][c2];

        } else {

            result += keyMatrix[r1][c2];
            result += keyMatrix[r2][c1];

        }
    }

    return result;
}
function encryptMessage() {

    try {

        let key = document.getElementById("key").value;
        let message = document.getElementById("message").value;

        if (!key.trim() || !message.trim()) {
            throw new Error("Enter both key and message.");
        }

        generateMatrix(key);

        let result = playfair(message, "encrypt");

        document.getElementById("result").value = result;

        document.getElementById("status").textContent =
            "Encryption successful!";

    } catch (error) {

        document.getElementById("status").textContent =
            error.message;
    }
}
function decryptMessage() {

    try {

        let key = document.getElementById("key").value;
        let message = document.getElementById("message").value;

        if (!key.trim() || !message.trim()) {
            throw new Error("Enter both key and ciphertext.");
        }

        generateMatrix(key);

        let result = playfair(message, "decrypt");

        document.getElementById("result").value = result;

        document.getElementById("status").textContent =
            "Decryption successful!";

    } catch (error) {

        document.getElementById("status").textContent =
            error.message;
    }
}
generateMatrix("MONARCHY");