const input = document.getElementById("textInput");
const showButton = document.getElementById("showButton");
const bgButton = document.getElementById("bgButton");
const displayArea = document.getElementById("displayArea");
const tableBody = document.getElementById("tableBody");
const addCount = document.getElementById("addCount");

const bgColors = ["lightblue", "lightgreen", "lightcoral"];
let bgIndex = 0;
let addedCount = 0;

function syncAddState() {
    addedCount = tableBody.rows.length;
    addCount.textContent = `追加回数: ${addedCount}`;
    showButton.style.display = addedCount >= 3 ? "none" : "inline-block";
}

showButton.addEventListener("click", () => {
    const value = input.value.trim();

    if (value === "") {
        alert("入力値が空です。");
        return;
    }

    displayArea.textContent = value;
    displayArea.classList.toggle("highlight");

    const row = document.createElement("tr");
    const textCell = document.createElement("td");
    const actionCell = document.createElement("td");
    const deleteButton = document.createElement("button");

    textCell.textContent = value;
    deleteButton.type = "button";
    deleteButton.textContent = "削除";
    deleteButton.addEventListener("click", () => {
        row.remove();
        syncAddState();
    });

    actionCell.appendChild(deleteButton);
    row.appendChild(textCell);
    row.appendChild(actionCell);
    tableBody.appendChild(row);

    while (tableBody.rows.length > 3) {
        tableBody.deleteRow(0);
    }

    syncAddState();
});

bgButton.addEventListener("click", () => {
    document.body.style.backgroundColor = bgColors[bgIndex];
    bgIndex = (bgIndex + 1) % bgColors.length;
});

for (let i = 1; i <= 5; i += 1) {
    console.log(`ループ回数: ${i}`);
}
