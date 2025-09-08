import * as fs from 'node:fs/promises';
import { PATH_DB } from '../constants/contacts.js';
import { faker } from '@faker-js/faker';
import { createFakeContact } from '../utils/createFakeContact.js';

const generateContacts = async (number) => {
  const contacts = await fs.readFile(PATH_DB, 'utf-8');
  const parseContacts = JSON.parse(contacts);

  const contactsFaker = faker.helpers.multiple(createFakeContact, {
    count: number,
  });

  const newDataBase = parseContacts.concat(contactsFaker);

  await fs.writeFile(PATH_DB, JSON.stringify(newDataBase, null, 2), 'utf-8');
};

generateContacts(5)
  .then(() => console.log('Contacts added successfully'))
  .catch((error) => console.error('Error generating contacts:', error.message));
