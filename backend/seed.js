import 'dotenv/config';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import { faker } from '@faker-js/faker';
import User from './src/models/User.js';
import Lead from './src/models/Lead.js';

await mongoose.connect(process.env.MONGODB_URI, { dbName: process.env.DB_NAME || 'erino_lms' });
console.log('Connected for seeding');

const TEST_EMAIL = process.env.SEED_USER_EMAIL || 'test@erino.io';
const TEST_PASS  = process.env.SEED_USER_PASSWORD || 'Test1234!';

await User.deleteMany({});
await Lead.deleteMany({});

const hash = await bcrypt.hash(TEST_PASS, 10);
await User.create({ email: TEST_EMAIL, password: hash });

const sources = ['website','facebook_ads','google_ads','referral','events','other'];
const statuses = ['new','contacted','qualified','lost','won'];

const leads = Array.from({ length: 120 }).map(() => ({
  first_name: faker.person.firstName(),
  last_name: faker.person.lastName(),
  email: faker.internet.email().toLowerCase(),
  phone: faker.phone.number(),
  company: faker.company.name(),
  city: faker.location.city(),
  state: faker.location.state(),
  source: faker.helpers.arrayElement(sources),
  status: faker.helpers.arrayElement(statuses),
  score: faker.number.int({ min: 0, max: 100 }),
  lead_value: faker.number.int({ min: 100, max: 50000 }),
  last_activity_at: faker.datatype.boolean() ? faker.date.recent({ days: 30 }) : null,
  is_qualified: faker.datatype.boolean()
}));

await Lead.insertMany(leads);
console.log('Seeded: user + 120 leads');
await mongoose.disconnect();
