const contactTableBody = document.querySelector("#contactTable tbody");
const contactForm = document.forms['contactForm'];

// const nameInput = document.querySelector("#name");
// const emailInput = document.querySelector("#email");
// const birthdateInput = document.querySelector("#birthdate");
// const favoriteInput = document.querySelector("#favorite");
const nameInput = contactForm['name'];
const emailInput = contactForm['email'];
const birthdateInput = contactForm['birthdate'];
const favoriteInput = contactForm['favorite'];

// const addBtn = document.querySelector("#addBtn");

contactForm.onsubmit = (event) => {

    event.preventDefault(); // Prevent the form from submitting and refreshing the page

    // const newContact = {
    //     id: initialId++,
    //     name: nameInput.value,
    //     email: emailInput.value,
    //     birthdate: birthdateInput.value 
    // }
    const newContact = new Contact(
        nameInput.value, 
        emailInput.value, 
        birthdateInput.value, 
        favoriteInput.checked
    );

    // contactTableBody.innerHTML += `
    //     <tr>
    //         <td>${newContact.id}</td>
    //         <td>${newContact.name}</td>
    //         <td>${newContact.email}</td>
    //         <td>${newContact.birthdate}</td>
    //     </tr>
    // `;

    contactTableBody.appendChild(newContact.getContactTableRow());

    console.log(newContact);
}

class Contact {
    static initialId = 1000;

    constructor(name, email, birthdate, favorite = false) {
        this.id = Contact.initialId++;
        this.name = name;
        this.email = email;
        this.birthdate = birthdate;
        this.favorite = favorite;
    }

    getContactTableRow() {
        const newRow = document.createElement("tr");
        newRow.innerHTML = `
            <td>${this.id}</td>
            <td>${this.name}</td>
            <td>${this.email}</td>
            <td>${this.birthdate}</td>
            <td>${this.isFavoriteYesNo}</td>
        `;
        return newRow;
    }

    get isFavoriteYesNo() {
        return this.favorite ? "Yes" : "No";
    }
}
