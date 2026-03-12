import db from "../../db";


const pool = db.pool;

const table = "employee";

const employeeSchema = `
employee_id SERIAL PRIMARY KEY,
store_id INTEGER REFERENCES stores(store_id) ON DELETE CASCADE,
user_id INTEGER REFERENCES users(user_id) ON DELETE CASCADE,
role VARCHAR(255) NOT NULL,
is_active BOOLEAN DEFAULT true,
createdat TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
modifiedat TIMESTAMP DEFAULT CURRENT_TIMESTAMP
`;

const createTable = async () => {
    try {
        const query = `CREATE TABLE IF NOT EXISTS ${table} (${employeeSchema})`;
        await pool.query(query);
        console.log(`Table ${table} created or already exists`);
    } catch (err) {
        console.error(`Error creating table ${table}:`, err);
        throw err;
    }
};

const initializeDatabase = async () => {
    try {
        await createTable();
        console.log('Employee table initialized');
    } catch (err) {
        console.error('Error initializing employee table:', err);
        throw err;
    }
};

export default {
    initializeDatabase
};