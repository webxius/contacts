// Contact List Manager

// Extracts the createApp function from the global Vue object
const { createApp } = Vue;

// Sample contacts used to seed the list on first load
const sampleContacts = [
  { name: 'Alice Smith',  email: 'alice@example.com', phoneNumber: '555-0101' },
  { name: 'Bob Jones',    email: 'bob@example.com',   phoneNumber: '555-0102' },
  { name: 'Carol White',  email: 'carol@example.com', phoneNumber: '555-0103' }
];

// Creates and mounts the Vue application instance
createApp({

  // Returns the initial reactive state for the app
  data() {
    return {
      // Load contacts from localStorage, or fall back to the sample contacts.
      contacts: JSON.parse(localStorage.getItem('contacts')) || sampleContacts,

      // Add Contact form starts blank, ready for the user to type into.
      newContact: { name: '', email: '', phoneNumber: '' },

      // Remove input starts blank, waiting for user input.
      contactNameToRemove: '',

      // Validation has run yet, set blank as initial value.
      formErrors: { name: '', email: '', phoneNumber: '' },

      // No contact removal has been attempted yet, set blank as initial value.
      removeError: ''
    };
  },

  methods: {

    /**
     * Validates all three add-form fields before a contact is added.
     * @returns {boolean} true if all fields are valid, false otherwise
     */
    validateForm() {
      // Reset errors so previous messages don't persist
      this.formErrors.name = '';
      this.formErrors.email = '';
      this.formErrors.phoneNumber = '';

      let valid = true;
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      // Name must be non-empty
      if (!this.newContact.name) {
        this.formErrors.name = 'Name is required.';
        valid = false;
      }

      // Email must be non-empty AND match a basic address pattern
      if (!this.newContact.email || !emailRegex.test(this.newContact.email)) {
        this.formErrors.email = 'A valid email address is required.';
        valid = false;
      }

      // Phone number must be non-empty
      if (!this.newContact.phoneNumber) {
        this.formErrors.phoneNumber = 'Phone number is required.';
        valid = false;
      }

      return valid;
    },

    /**
     * Save current contacts array to localStorage so data remain after 
     * reloading the browser. Called after every add or remove operation.
     */
    saveContacts() {
      localStorage.setItem('contacts', JSON.stringify(this.contacts));
    },

    /**
     * Add contact to the list.
     */
    addContact() {
      if (!this.validateForm()) return;
      
      // Append a copy of newContact to the list.
      this.contacts.push({ ...this.newContact });

      // Clear the form for the next entry
      this.newContact.name = '';
      this.newContact.email = '';
      this.newContact.phoneNumber = '';

      this.saveContacts();
    },

    /**
     * Removes contact from the list by exact name.
     */
    removeContact() {
      // Sets removeError if the input is empty or the name is not found.
      if (!this.contactNameToRemove) {
        this.removeError = 'Please enter a name.';
        return;
      }

      // Check if a contact with that name exists (case-sensitive)
      const contactExists = this.contacts.some(c => c.name === this.contactNameToRemove);

      if (contactExists) {
        // Keep all contacts except the one being removed
        this.contacts = this.contacts.filter(c => c.name !== this.contactNameToRemove);
        this.removeError = '';
        this.contactNameToRemove = '';
        this.saveContacts();
      } else {
        this.removeError = 'Contact not found.';
      }
    }
  }

}).mount('#app');
