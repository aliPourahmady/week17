import React, { useEffect, useState } from "react";
import inputs from "../const/input";
import { v4 as uuidv4 } from "uuid";

import styles from "./Contacts.module.css";
import ContactsList from "./ContactsList";

import { IoMdInformationCircleOutline } from "react-icons/io";

function Contacts() {
  const [contacts, setContacts] = useState(() => {
    const stored = localStorage.getItem("contacts");
    return stored ? JSON.parse(stored) : [];
  });
  const [alert, setAlert] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [editId, setEditId] = useState(null);
  const [selected, setSelected] = useState([]);
  const [error, setError] = useState({});
  const [contact, setContact] = useState({
    id: "",
    name: "",
    lastName: "",
    email: "",
    phone: "",
  });

  useEffect(() => {
    localStorage.setItem("contacts", JSON.stringify(contacts));
  }, [contacts]);

  const validateData = (contactData) => {
    const newErrors = {};

    if (!contactData.name.trim()) {
      newErrors.name = "Name is required";
    } else if (contactData.name.trim().length < 2) {
      newErrors.name = "Name must be at least 2 characters";
    }

    if (!contactData.lastName.trim()) {
      newErrors.lastName = "Last name is required";
    } else if (contactData.lastName.trim().length < 2) {
      newErrors.lastName = "Last name must be at least 2 characters";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!contactData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!emailRegex.test(contactData.email.trim())) {
      newErrors.email = "Please enter a valid email address";
    }

    const phoneRegex = /^\d{10,15}$/;
    if (!contactData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!phoneRegex.test(contactData.phone.trim())) {
      newErrors.phone =
        "Phone must contain only digits and be 10–15 characters long";
    }

    return newErrors;
  };

  const alertTimeOut = (message) => {
    setAlert(message);
    setTimeout(() => setAlert(""), 2000);
  };
  const editHandler = (contactData) => {
    setContact({
      id: contactData.id,
      name: contactData.name || "",
      lastName: contactData.lastName || "",
      email: contactData.email || "",
      phone: contactData.phone || "",
    });
    setIsEditing(true);
    setEditId(contactData.id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const changeHandler = (e) => {
    const name = e.target.name;
    const value = e.target.value;
    setContact((contact) => ({ ...contact, [name]: value }));
    setError((c) => ({ ...c, [name]: undefined }));
  };
  const addHandler = () => {
    const validationError = validateData(contact);
    if (Object.keys(validationError).length > 0) {
      console.log(validationError);
      setError(validationError);
      alertTimeOut("Please fill in all required fields correctly.");
      return;
    }

    if (isEditing) {
      const updateContacts = contacts.map((c) =>
        c.id === editId ? { ...contact, id: editId } : c,
      );

      setContacts(updateContacts);
      alertTimeOut("Contact updated successfully.");
    } else {
      const newContact = { ...contact, id: uuidv4() };
      const updateContacts = [...contacts, newContact];
      setContacts(updateContacts);
      alertTimeOut("Contact added successfully.");
    }
    setContact({
      name: "",
      lastName: "",
      email: "",
      phone: "",
    });
    setIsEditing(false);
    setEditId(null);
    setError({});
  };
  const cancelEditing = () => {
    setContact({
      name: "",
      lastName: "",
      email: "",
      phone: "",
    });
    setIsEditing(false);
    setEditId(null);

    alertTimeOut("Edit cancelled.");
  };
  const deleteHandler = (id) => {
    const newContacts = contacts.filter((contact) => contact.id !== id);
    setContacts(newContacts);
    alertTimeOut("Contact deleted successfully.");
  };
  const selecteHandler = (id) => {
    setSelected((c) =>
      c.includes(id) ? c.filter((selected) => selected !== id) : [...c, id],
    );
  };
  const deleteSelectedHandler = () => {
    const remainingContact = contacts.filter((c) => !selected.includes(c.id));
    setContacts(remainingContact);
    setSelected([]);
  };

  return (
    <div className={styles.container}>
      <div className={styles.form}>
        {inputs.map((input, index) => (
          <div className={styles.inputs} key={index}>
            {/* // <> */}
            <input
              type={input.type}
              placeholder={input.placeholder}
              name={input.name}
              value={contact[input.name]}
              onChange={changeHandler}
            />
            {error[input.name] && (
              <span className={styles.error}>{error[input.name]}</span>
            )}
            {/* </> */}
          </div>
        ))}
        <button onClick={addHandler}>
          {isEditing ? "Update Contact" : "Add Contact"}
        </button>
        {isEditing && <button onClick={cancelEditing}>Cancel</button>}
      </div>
      <div className={styles.alerts}>
        {alert && (
          <span
            className={styles.alert}
            onClick={() => {
              setAlert("");
            }}
          >
            <IoMdInformationCircleOutline className={styles.icon} />
            {alert}
          </span>
        )}
      </div>

      <ContactsList
        contacts={contacts}
        setContacts={setContacts}
        deleteHandler={deleteHandler}
        editHandler={editHandler}
        selected={selected}
        selecteHandler={selecteHandler}
        deleteSelectedHandler={deleteSelectedHandler}
      />
    </div>
  );
}

export default Contacts;
