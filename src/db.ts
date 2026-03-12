import dotenv from 'dotenv';
import bcrypt from 'bcrypt';
import { Pool } from 'pg';
dotenv.config();

const pool = new Pool({
    host: process.env.POSTGRES_HOST,
    user: process.env.POSTGRES_USER,
    password: process.env.POSTGRES_PASSWORD,
    port: process.env.POSTGRES_PORT ? Number(process.env.POSTGRES_PORT) : 3000,
    database: process.env.POSTGRES_DB,
});
pool.connect()
    .then(() => console.log('Connected to PostgreSQL database'))
    .catch((err: any) => console.error('Connection error', err.stack));

// Generic database functions
const getListFrom = async (table: string, selection = "*", whereClause = "", values = []) => {
    try {
        const query = `SELECT ${selection} FROM ${table} ${whereClause ? `WHERE ${whereClause}` : ""}`;
        const result = await pool.query(query, values);
        return result.rows;
    } catch (err) {
        console.error(`Error fetching data from ${table}:`, err);
        throw err;
    }
};

const getRecordById = async (table: string, keyIdPair: any) => {
    const [key, id] = Object.entries(keyIdPair)[0] || [];
    try {
        const result = await pool.query(`SELECT * FROM ${table} WHERE ${key} = $1`, [id]);
        return result.rows[0];
    } catch (err) {
        console.error(`Error fetching data from ${table} with ${key} = ${id}:`, err);
        throw err;
    }
};

const createRecord = async (table: string, data: any) => {
    try {
        const columns = Object.keys(data).join(", ");
        const values = Object.values(data);
        const placeholders = values.map((_, index) => `$${index + 1}`).join(", ");
        // encrypt password if it's a store record
        if (table === "stores" && data.store_password) {
            // Implement password hashing here (e.g., using bcrypt)
            const hashedPassword = await bcrypt.hash(data.store_password, 10);
            values[columns.split(", ").indexOf("store_password")] = hashedPassword;
        }
        const result = await pool.query(`INSERT INTO ${table} (${columns}) VALUES (${placeholders}) RETURNING *`, values);
        return result.rows[0];
    } catch (err) {
        console.error(`Error creating record in ${table}:`, err);
        throw err;
    }
};

const deleteRecord = async (table: string, keyIdPair: any) => {
    const [key, id] = Object.entries(keyIdPair)[0] || [];
    try {
        const result = await pool.query(`DELETE FROM ${table} WHERE ${key} = $1 RETURNing *`, [id]);
        return result.rows[0];
    } catch (err) {
        console.error(`Error deleting record from ${table} with ${key} = ${id}:`, err);
        throw err;
    }
};

const updateRecord = async (table: string, keyIdPair: any, data: any) => {
    const [key, id] = Object.entries(keyIdPair)[0] || [];
    try {
        const setClause = Object.keys(data).map((col, index) => `${col} = $${index + 1}`).join(", ");
        const values = Object.values(data);
        const result = await pool.query(`UPDATE ${table} SET ${setClause} WHERE ${key} = $${values.length + 1} RETURNING *`, [...values, id]);
        return result.rows[0];
    }
    catch (err) {
        console.error(`Error updating record in ${table} with ${key} = ${id}:`, err);
        throw err;
    }
};

const getRecordByWhereClause = async (table: string, whereClause: string, values: any) => {
    try {
        const result = await pool.query(`SELECT * FROM ${table} WHERE ${whereClause}`, values);
        return result.rows[0];
    }
    catch (err) {
        console.error(`Error fetching record from ${table} with where clause ${whereClause}:`, err);
        throw err;
    }
};

const getRecordByMultipleWhereClause = async (table: string, whereClause: string, values: any) => {
    try {
        const result = await pool.query(`SELECT * FROM ${table} WHERE ${whereClause}`, values);
        return result.rows;
    }
    catch (err) {
        console.error(`Error fetching records from ${table} with where clause ${whereClause}:`, err);
        throw err;
    }
};

export default {
    pool,
    getListFrom,
    getRecordById,
    createRecord,
    deleteRecord,
    updateRecord,
    getRecordByWhereClause,
    getRecordByMultipleWhereClause,
};