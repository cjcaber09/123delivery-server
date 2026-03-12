import db from "../../db"

const pool = db.pool;

// Mock data for orders
const orders = [
    {
        order_id: 1,
        user_id: 1,
        store_id: 1005,
        total_amount: 29.99,
        order_status: 'pending',
        createdat: new Date(),
        modifiedat: new Date()
    }
];

// create orders table and insert mock data
const table = 'orders';
const orderSchema = `
    order_id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(user_id) ON DELETE CASCADE,
    store_id INTEGER REFERENCES stores(store_id) ON DELETE CASCADE,
    total_amount DECIMAL(10, 2) GENERATED ALWAYS AS STORED,
    order_status VARCHAR(20) NOT NULL DEFAULT 'pending',
    createdat TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    modifiedat TIMESTAMP DEFAULT CURRENT_TIMESTAMP
`;

const createTable = async () => {
    try {
        const query = `CREATE TABLE IF NOT EXISTS ${table} (${orderSchema})`;
        await pool.query(query);
        console.log(`Table ${table} created or already exists`);
    } catch (err) {
        console.error(`Error creating table ${table}:`, err);
        throw err;
    }
};

const populateMockData = async () => {
    try {
        for (const order of orders) {
            const columns = Object.keys(order).join(", ");
            const values = Object.values(order);
            const placeholders = values.map((_, index) => `$${index + 1}`).join(", ");
            await pool.query(`INSERT INTO ${table} (${columns}) VALUES (${placeholders}) ON CONFLICT DO NOTHING`, values);
        }
        console.log('Mock data inserted into orders table');
    } catch (err) {
        console.error('Error inserting mock data into orders table:', err);
        throw err;
    }
};
const initializeDatabase = async () => {
    try {
        await createTable();
        await populateMockData();
        console.log('Orders table initialized');
    } catch (err) {
        console.error('Error initializing orders table:', err);
    }
};

export default {
    initializeDatabase
};