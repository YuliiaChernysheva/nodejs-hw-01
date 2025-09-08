import { PATH_DB } from '../constants/contacts.js';
import * as fs from 'node:fs/promises';
import { createFakeContact } from '../utils/createFakeContact.js';

export const addOneContact = async () => {
  const contacts = await fs.readFile(PATH_DB, 'utf-8');
  const parseContacts = JSON.parse(contacts);

  const newContact = createFakeContact();
  parseContacts.push(newContact);

  await fs.writeFile(PATH_DB, JSON.stringify(parseContacts, null, 2), 'utf-8');
};

addOneContact()
  .then(() => console.log('New contact added successfully'))
  .catch((error) => console.error('Error adding contact:', error.message));
