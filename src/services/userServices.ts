import db from "../db";

const pool = db.pool;

const getUserByUsername = async (username: string) => {
    try {
        const query = 'SELECT * FROM users WHERE username = $1 AND is_active = true';
        const result = await pool.query(query, [username]);
        return result.rows[0];
    } catch (err) {
        console.error(err);
        throw new Error('Error fetching user by username');
    }
};

const getUserByEmail = async (email: string) => {
    try {
        const query = 'SELECT * FROM users WHERE email = $1 AND is_active = true';
        const result = await pool.query(query, [email]);
        return result.rows[0];
    }
    catch (err) {
        console.error(err);
        throw new Error('Error fetching user by email');
    }
};

const updateUserDeliveryAddress = async (user_id: number, delivery_address: string) => {
    try {
        const query = 'UPDATE users SET delivery_address = $1, modifiedat = CURRENT_TIMESTAMP WHERE user_id = $2 RETURNING *';
        const result = await pool.query(query, [delivery_address, user_id]);
        return result.rows[0];
    } catch (err) {
        console.error(err);
        throw new Error('Error updating user delivery address');
    }
};

export default {
    getUserByUsername,
    getUserByEmail,
    updateUserDeliveryAddress
};