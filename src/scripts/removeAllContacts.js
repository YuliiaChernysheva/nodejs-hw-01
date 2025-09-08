import { PATH_DB } from '../constants/contacts.js';
import * as fs from 'node:fs/promises';

export const removeAllContacts = async () => {
  await fs.writeFile(PATH_DB, JSON.stringify([], null, 2), 'utf-8');
};

removeAllContacts()
  .then(() => console.log('All contacts have been removed'))
  .catch((error) => console.error('Error:', error.message));
