import * as fs from 'node:fs/promises';
import { PATH_DB } from '../constants/contacts.js';

const writeContacts = async () => {
  const contacts = await fs.writeFile(PATH_DB, 'utf-8');
  const parseContacts = JSON.parse(contacts);

  fs.writeFile(PATH_DB, JSON.stringify(parseContacts, null, 2), {
    encoding: 'utf-8',
  });
};

writeContacts();
