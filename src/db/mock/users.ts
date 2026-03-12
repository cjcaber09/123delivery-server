import models from '../../db';

const pool = models.pool;

// create schema
const userSchema = `
user_id SERIAL PRIMARY KEY,
username VARCHAR(255) UNIQUE NOT NULL,
password VARCHAR(255) NOT NULL,
email VARCHAR(255) UNIQUE NOT NULL,
is_active BOOLEAN DEFAULT true,
createdat TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
modifiedat TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
is_admin BOOLEAN DEFAULT false,
`;

createTable('users', userSchema);

async function createTable(tableName: string, schema: string) {
    try {
        const query = `CREATE TABLE IF NOT EXISTS ${tableName} (${schema})`;
        await pool.query(query);
        console.log(`Table ${tableName} created or already exists`);
    }
    catch (err) {
        console.error(`Error creating table ${tableName}:`, err);
        throw err;
    }
}

// mock data for users table
const mockUsers = [
    {
        username: 'testuser',
        password: 'testpassword',
        email: 'testuser@example.com'
    },
    {
        username: 'adminuser',
        password: 'adminpassword',
        email: 'adminuser@example.com',
        is_admin: true
    },
    {
        username: 'inactiveuser',
        password: 'inactivepassword',
        email: 'inactiveuser@example.com',
        is_active: false
    }
];

const insertMockUsers = async () => {
    try {
        for (let user of mockUsers) {
            const query = `INSERT INTO users (username, password, email, is_admin, is_active) VALUES ($1, $2, $3, $4, $5) ON CONFLICT (username) DO NOTHING`;
            const values = [user.username, user.password, user.email, user.is_admin || false, user.is_active || true];
            await pool.query(query, values);
        }
        console.log('Mock users inserted');
    } catch (err) {
        console.error('Error inserting mock users:', err);
        throw err;
    }
};

// Initialize the database by creating necessary tables and inserting mock data
const initializeDatabase = async () => {
    try {
        await createTable('users', userSchema);
        await insertMockUsers();
        console.log('Database initialized with mock users');
    } catch (err) {
        console.error('Error initializing database:', err);
    }
};


export default {
    initializeDatabase
};