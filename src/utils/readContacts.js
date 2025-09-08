import * as fs from 'node:fs/promises';
import { PATH_DB } from '../constants/contacts.js';

const readContacts = async () => {
  const contacts = await fs.readFile(PATH_DB, 'utf-8');
  const parseContacts = JSON.parse(contacts);
  return parseContacts;
};

readContacts();
