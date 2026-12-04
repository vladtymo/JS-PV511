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

const contacts = [];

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

    contacts.push(newContact);
    contactTableBody.appendChild(Contact.getContactTableRow(newContact));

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

    static getContactTableRow(contact) {
        const newRow = document.createElement("tr");
        newRow.innerHTML = `
            <td>${contact.id}</td>
            <td>${contact.name}</td>
            <td>${contact.email}</td>
            <td>${contact.birthdate}</td>
            <td>${Contact.getFavoriteYesNo(contact)}</td>
        `;
        return newRow;
    }

    static getFavoriteYesNo(contact) {
        return contact.favorite ? "Yes" : "No";
    }
}

// ------- Local Storage Integration ------- 
const key = "contact-list";

function load() {
    const storedContacts = localStorage.getItem(key);
    if (storedContacts == null) return;

    contacts.push(...JSON.parse(storedContacts));

    contacts.forEach(contact => {
        contactTableBody.appendChild(Contact.getContactTableRow(contact));
    });
}
function save() {
    localStorage.setItem(key, JSON.stringify(contacts));
}

window.onbeforeunload = save;
window.onload = load;