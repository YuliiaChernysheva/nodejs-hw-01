import * as fs from 'node:fs/promises';
import { PATH_DB } from '../constants/contacts.js';

export const removeLastContact = async () => {
  const contacts = await fs.readFile(PATH_DB, 'utf-8');
  const parseContacts = JSON.parse(contacts);

  if (parseContacts.length === 0) {
    return;
  }
  parseContacts.pop();

  await fs.writeFile(PATH_DB, JSON.stringify(parseContacts, null, 2), 'utf-8');
};

removeLastContact()
  .then(() => console.log('Last contact removed'))
  .catch((error) =>
    console.error('Error removing last contact:', error.message),
  );
