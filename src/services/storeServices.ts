import models from '../db';
const pool = models.pool;
const getRecordByUsername = async (table: string, username: string) => {
    try {
        const result = await pool.query(`SELECT * FROM ${table} WHERE store_username = $1`, [username]);
        return result.rows[0];
    }
    catch (err) {
        console.error(`Error fetching data from ${table} with store_username = ${username}:`, err);
        throw err;
    }
};

const getActiveStore = async (table: string, username?: string) => {
    try {
        const result = await pool.query(`SELECT * FROM ${table} WHERE store_username = $1 AND is_active = true`, [username]);
        return result.rows[0];
    }
    catch (err) {
        console.error(`Error fetching active store from ${table} with store_username = ${username}:`, err);
        throw err;
    }
};
export default {
    getRecordByUsername,
    getActiveStore,
};