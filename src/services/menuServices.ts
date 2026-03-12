import models from '../db';

const pool = models.pool;

const softDeleteRecord = (table: string, menu_id: number) => {
    try {
        // Soft delete by setting is_active to false and updating modified_at
        const modifiedAt = new Date();
        return pool.query(`UPDATE ${table} SET is_active = false, modified_at = $1 WHERE menu_id = $2 RETURNING *`, [modifiedAt, menu_id]);
    } catch (err) {
        console.error(err);
        throw new Error('Error soft deleting record');
    }
};
const getMenuItemsByStoreId = async (store_id: number) => {
    try {
        let query = 'SELECT * FROM menu WHERE store_id = $1 AND is_active = true';
        const result = await pool.query(query, [store_id]);
        return result.rows;
    } catch (err) {
        console.error(err);
        throw new Error('Error fetching menu items by store_id');
    }
};

const paginatedMenuItems = async (store_id: number, page: number, limit: number) => {
    try {
        const offset = (page - 1) * limit;
        let query = 'SELECT * FROM menu WHERE store_id = $1 AND is_active = true ORDER BY createdat ASC LIMIT $2 OFFSET $3';
        const result = await pool.query(query, [store_id, limit, offset]);
        return result.rows;
    } catch (err) {
        console.error(err);
        throw new Error('Error fetching paginated menu items');
    }
};
export default {
    softDeleteRecord,
    getMenuItemsByStoreId,
    paginatedMenuItems
};