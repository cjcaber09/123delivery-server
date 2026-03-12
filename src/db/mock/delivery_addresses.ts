import db from '../../db';

const pool = db.pool;

// Mock data for delivery addresses
const table = 'delivery_addresses';

// create table for delivery addresses
const deliveryAddressSchema = `
    address_id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(user_id) ON DELETE CASCADE,
    house VARCHAR(255) NOT NULL,
    city VARCHAR(255) NOT NULL,
    zip VARCHAR(20) NOT NULL,
    street VARCHAR(255) NOT NULL,
    is_active BOOLEAN DEFAULT true,
    default_address BOOLEAN DEFAULT false,
    contact_name VARCHAR(255) NOT NULL,
    contact_phone VARCHAR(20) NOT NULL,
    createdat TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    modifiedat TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
`;

const createTable = async () => {
    try {
        const query = `CREATE TABLE IF NOT EXISTS ${table} (${deliveryAddressSchema})`;
        await pool.query(query);
        console.log(`Table ${table} created or already exists`);
    } catch (err) {
        console.error(`Error creating table ${table}:`, err);
        throw err;
    }
};

const mockData = [
    {
        user_id: 1,
        house: '123',
        city: 'Anytown',
        zip: '12345',
        street: 'Main St',
        contact_name: 'John Doe',
        contact_phone: '555-1234'
    },
    {
        user_id: 1,
        house: '456',
        city: 'Anytown',
        zip: '12345',
        street: 'Second St',
        contact_name: 'John Doe',
        contact_phone: '555-5678',
        default_address: true
    }

];
const populateMockData = async () => {
    try {
        for (const row of mockData) {
            const query = `INSERT INTO ${table} (user_id, house, city, zip, street, contact_name, contact_phone, default_address) VALUES ($1, $2, $3, $4, $5, $6, $7, $8)`;
            await pool.query(query, [
                row.user_id,
                row.house,
                row.city,
                row.zip,
                row.street,
                row.contact_name,
                row.contact_phone,
                row.default_address
            ]);
        }
        console.log('Mock data inserted into delivery_addresses table');
    } catch (err) {
        console.error('Error inserting mock data into delivery_addresses table:', err);
        throw err;
    }
};

const initializeDatabase = async () => {
    try {
        await createTable();
        await populateMockData();
        console.log('Delivery addresses table initialized');
    }
    catch (err) {
        console.error('Error initializing delivery addresses table:', err);
    }
};

export default {
    initializeDatabase
};