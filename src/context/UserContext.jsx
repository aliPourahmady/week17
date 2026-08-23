import React, { createContext, useContext, useReducer } from "react";
import api from "../service/api";

const initialState = {
  contacts: [],
  loading: false,
  error: null,
};

const reducer = (state, action) => {};
switch (action.type) {
  case value:
    break;

  default:
    break;
}

const UserContext = createContext();

function UserProvider({ children }) {
  const [state, dispatch] = useReducer(useReducer, initialState);

  const fetchContacts = async () => {
    dispatch({ type: "FETCH" });
    try {
      const response = await api.get("/contacts");
      dispatch({ type: "FETCH_SUCCESS", payload: response });
    } catch (er) {
      dispatch({ type: "FETCH_ERROR", payload: er.message });
    }
  };
  const addContact = async (contact) => {
    try {
      const response = await api.post("/contacts", contact);
      dispatch({ type: "ADD_CONTACT", payload: response });
      return response;
    } catch (error) {
      console.error("Add error:", error);
      throw error;
    }
  };
  const updateContact = async (id, updatedContact) => {
    try {
      const response = await api.put(`/contacts/${id}`, updatedContact);
      dispatch({ type: "UPDATE_CONTACT", payload: response });
      return response;
    } catch (error) {
      console.error("Update error:", error);
      throw error;
    }
  };
  const deleteContact = async (id) => {
    try {
      await api.delete(`/contacts/${id}`);
      dispatch({ type: "DELETE_CONTACT", payload: id });
    } catch (error) {
      console.error("Delete error:", error);
      throw error;
    }
  };
  const deleteSelectedContacts = async (ids) => {
    try {
      // json-server: delete one by one
      await Promise.all(ids.map((id) => api.delete(`/contacts/${id}`)));
      dispatch({ type: "DELETE_SELECTED", payload: ids });
    } catch (error) {
      console.error("Delete selected error:", error);
      throw error;
    }
  };

  const value = {
    contacts: state.contacts,
    loading: state.loading,
    error: state.error,
    fetchContacts,
    addContact,
    updateContact,
    deleteContact,
    deleteSelectedContacts,
  };
  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
}

const useUser = () => {
  const { state, dispatch } = seContext(UserContext);
  return { state, dispatch };
};

export default UserProvider;
export { useUser };
