import models from '../../db';

const pool = models.pool;
import bcrypt from 'bcrypt';

// Generic database functions
// create store record with password hashing
const tableName = 'stores';
const tableColumns = `store_id SERIAL PRIMARY KEY,
store_name VARCHAR(255) NOT NULL,
store_username VARCHAR(255) UNIQUE NOT NULL,
store_password VARCHAR(255) NOT NULL,
description varchar(255),
is_active BOOLEAN DEFAULT true,
createdat TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
modifiedat TIMESTAMP DEFAULT CURRENT_TIMESTAMP`;

const mockdbContent = [
    {
        store_name: 'Test Store',
        store_username: 'teststore',
        store_password: 'testpassword',
        description: 'This is a test store',
    },
    {
        store_name: 'Another Store',
        store_username: 'anotherstore',
        store_password: 'anotherpassword',
        description: 'This is another test store',
    },
    {
        store_name: 'Inactive Store',
        store_username: 'inactivestore',
        store_password: 'inactivepassword',
        description: 'This store is inactive',
        is_active: false,
    }
];

const createTable = async (table: string, columns: string) => {
    try {
        // bcrypt passwords for mock data
        for (let record of mockdbContent) {
            if (record.store_password) {
                record.store_password = await bcrypt.hash(record.store_password, 10);
            }
        }
        const query = `CREATE TABLE IF NOT EXISTS ${table} (${columns})`;
        await pool.query(query);
        console.log(`Table ${table} created or already exists`);
    } catch (err) {
        console.error(`Error creating table ${table}:`, err);
        throw err;
    }
};


// Initialize the database by creating necessary tables
const initializeDatabase = async () => {
    try {
        await createTable(tableName, tableColumns);
        console.log('Database initialized');
    } catch (err) {
        console.error('Error initializing database:', err);
    }
};

export default {
    initializeDatabase
};