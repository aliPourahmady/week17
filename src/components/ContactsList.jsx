import React, { useEffect, useState } from "react";
import ContactItem from "./ContactItem";
import Modal from "./Modal";

import styles from "./ContactsList.module.css";
import SearchBox from "./SearchBox";

function ContactsList({
  contacts,
  setContacts,
  deleteHandler,
  editHandler,
  selected,
  selecteHandler,
  deleteSelectedHandler,
}) {
  const [search, setSearch] = useState([]);
  const [filterContacts, setFilterContacts] = useState(contacts);
  const [selectedModal, setSelectedModal] = useState(false);

  useEffect(() => {
    setContacts(filterContacts);
  }, [search]);

  const searchHandler = () => {
    if (search) {
      const lowerSearch = search.toLowerCase();
      const filtered = filterContacts.filter(
        (contact) =>
          contact.name.toLowerCase().includes(lowerSearch) ||
          contact.lastName.toLowerCase().includes(lowerSearch) ||
          contact.email.toLowerCase().includes(lowerSearch) ||
          contact.phone.includes(lowerSearch),
      );
      setContacts(filtered);
    } else {
      setContacts(filterContacts);
    }
  };
  return (
    <>
      {selectedModal && (
        <Modal
          setModalOpen={setSelectedModal}
          onConfirm={deleteSelectedHandler}
        >
          <h1>Delete selected contacts?</h1>
          <p>You are about to delete {selected.length} contacts.</p>
        </Modal>
      )}
      <div className={styles.container}>
        <h3>Contacts List</h3>
        <div className={styles.header}>
          <div className={styles.selected}>
            <button
              onClick={() => {
                setSelectedModal(true);
              }}
              disabled={selected.length === 0}
            >
              Delete selected user ({selected.length})
            </button>
          </div>
          <div>
            <SearchBox
              search={search}
              setSearch={setSearch}
              searchHandler={searchHandler}
            />
          </div>
        </div>
        {contacts.length ? (
          <ul className={styles.contact}>
            {contacts.map((contact) => (
              <ContactItem
                key={contact.id}
                data={contact}
                deleteHandler={deleteHandler}
                editHandler={editHandler}
                selected={selected}
                selecteHandler={selecteHandler}
              />
            ))}
          </ul>
        ) : (
          <p className={styles.message}>No Contacts Found</p>
        )}
      </div>
    </>
  );
}

export default ContactsList;
