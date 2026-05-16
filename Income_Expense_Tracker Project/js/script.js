const balance = document.querySelector("#balance");
const inc_amt = document.querySelector("#inc-amt");
const exp_amt = document.querySelector("#exp-amt");
const trans = document.querySelector("#trans");
const form = document.querySelector("#form");
const description = document.querySelector("#desc");
const amount = document.querySelector("#amount");


// Load transactions from localStorage
let transaction =
    JSON.parse(localStorage.getItem("trans")) || [];



/* Display transactions */

function loadTransactionDetails(transaction) {

    const sign =
        transaction.amount < 0
        ? "-"
        : "+";

    const item =
        document.createElement("li");

    item.classList.add(
        transaction.amount < 0
        ? "exp"
        : "inc"
    );

    item.innerHTML = `
        <div>
            <strong>
                ${transaction.description}
            </strong>

            <br>

            <small>
                ${transaction.date}
            </small>
        </div>

        <span>
            ${sign}₹${Math.abs(transaction.amount)}
        </span>

        <button
        class="btn-del"
        onclick="removeTrans(${transaction.id})">
        x
        </button>
    `;

    trans.appendChild(item);
}



/* Delete transaction */

function removeTrans(id) {

    if (confirm("Are you sure?")) {

        transaction =
            transaction.filter(
                item =>
                item.id !== id
            );

        UpdateLocalStorage();
        config();
    }
}



/* Update balance */

function UpdateAmount() {

    const amounts =
        transaction.map(
            item =>
            item.amount
        );


    const total =
        amounts.reduce(
            (acc, item) =>
            acc + item,
            0
        ).toFixed(2);


    balance.innerHTML =
        `₹ ${total}`;


    const income =
        amounts
        .filter(
            item =>
            item > 0
        )
        .reduce(
            (acc, item) =>
            acc + item,
            0
        )
        .toFixed(2);


    inc_amt.innerHTML =
        `₹ ${income}`;


    const expense =
        amounts
        .filter(
            item =>
            item < 0
        )
        .reduce(
            (acc, item) =>
            acc + item,
            0
        )
        .toFixed(2);


    exp_amt.innerHTML =
        `₹ ${Math.abs(expense)}`;
}



/* Add transaction */

function addTransaction(e) {

    e.preventDefault();


    if (
        description.value.trim() === ""
        ||
        amount.value.trim() === ""
    ) {

        alert(
            "Enter valid data"
        );

    }
    else {

        const today =
            new Date()
            .toLocaleDateString(
                "en-IN"
            );


        const newTransaction = {

            id:
                Date.now(),

            description:
                description.value,

            amount:
                +amount.value,

            date:
                today
        };


        transaction.push(
            newTransaction
        );


        UpdateLocalStorage();
        config();


        description.value =
            "";

        amount.value =
            "";
    }
}



/* Save to localStorage */

function UpdateLocalStorage() {

    localStorage.setItem(
        "trans",
        JSON.stringify(transaction)
    );

}



/* Load all */

function config() {

    trans.innerHTML =
        "";

    transaction.forEach(
        loadTransactionDetails
    );

    UpdateAmount();
}



/* Event listeners */

form.addEventListener(
    "submit",
    addTransaction
);


window.addEventListener(
    "load",
    config
);