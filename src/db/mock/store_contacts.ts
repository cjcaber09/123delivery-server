// connect to the database and create a table for store contacts, then populate it with mock data
import models from '../../db';

const pool = models.pool;

// Mock data for store contacts
const storeContacts = [
    {
        store_id: 1005,
        contact_name: 'John Doe',
        contact_email: 'johndoe@example.com',
        contact_phone: '123-456-7890',
        contact_address: '123 Main St, Anytown, USA'
    }
];

const table = 'store_contacts';
const storeContactSchema = `
    contact_id SERIAL PRIMARY KEY,
    contact_name VARCHAR(255) NOT NULL,
    contact_email VARCHAR(255) NOT NULL,
    contact_phone VARCHAR(20),
    contact_address VARCHAR(255),
    store_id INTEGER REFERENCES stores(store_id) ON DELETE CASCADE,
    is_active BOOLEAN DEFAULT true,
    createdat TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    modifiedat TIMESTAMP DEFAULT CURRENT_TIMESTAMP
`;

const createTable = async () => {
    try {
        const query = `CREATE TABLE IF NOT EXISTS ${table} (${storeContactSchema})`;
        await pool.query(query);
        console.log(`Table ${table} created or already exists`);
    } catch (err) {
        console.error(`Error creating table ${table}:`, err);
        throw err;
    }
};

const populateMockData = async () => {
    try {
        for (let contact of storeContacts) {
            const columns = Object.keys(contact).join(", ");
            const values = Object.values(contact);
            const placeholders = values.map((_, index) => `$${index + 1}`).join(", ");
            await pool.query(`INSERT INTO ${table} (${columns}) VALUES (${placeholders}) ON CONFLICT DO NOTHING`, values);
        }
        console.log('Mock data inserted into store_contacts table');
    } catch (err) {
        console.error('Error inserting mock data into store_contacts table:', err);
        throw err;
    }
};
const initializeDatabase = async () => {
    try {
        await createTable();
        await populateMockData();
        console.log('Store contacts table initialized');
    } catch (err) {
        console.error('Error initializing store contacts table:', err);
    }
};

export default {
    initializeDatabase,
};