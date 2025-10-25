import { database } from "./firebase";
import { ref, push } from "firebase/database";

export const saveContact = (contact) => {
  const contactsRef = ref(database, "contacts");
  return push(contactsRef, contact); // push adds a new record
};
