const fNameInput = document.getElementById("fname");
const mNameInput = document.getElementById("mname");
const lNameInput = document.getElementById("lname");
const resultTxt = document.getElementById("displayFullname");

function generateFullname() {
    const firstName = fNameInput.value.trim();
    const middleName = mNameInput.value.trim();
    const lastName = lNameInput.value.trim();

    const fullName = `${firstName} ${middleName} ${lastName}`;
    resultTxt.innerText = fullName.replace(/\s+/g, ' ').trim();
}

function clearEntries() {
    fNameInput.value = "";
    mNameInput.value = "";
    lNameInput.value = "";
    resultTxt.innerText = "";
}