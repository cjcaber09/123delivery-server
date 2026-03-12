

// Store login controller
import bcrypt from 'bcrypt'
import auth from '../middleware/auth'
import db from "../services/storeServices"
import utils from "../utils/utils"
import { Request, Response } from "express";

interface StoreLogin {
    store_username: string;
    store_password: string;
}

const loginStore = async (req: Request<{}, {}, StoreLogin>, res: Response) => {
    try {
        const { store_username, store_password } = req.body;
        const store = await db.getRecordByUsername('stores', store_username);
        if (!store) return utils.sendErrorResponse(res, 404, 'Store not found');
        // Here you should add password verification logic (e.g., bcrypt.compare)
        const isPasswordValid = await bcrypt.compare(store_password, store.store_password);
        if (!isPasswordValid) return utils.sendErrorResponse(res, 401, 'Invalid credentials');
        // Generate and return a token or session here if needed. For now, just return a success message.
        const token = auth.generateToken({ store_id: store.store_id, store_username: store.store_username });
        res.json({ message: 'Login successful', store: { store_id: store.store_id, store_username: store.store_username }, token });
    } catch (err: any) {
        utils.sendErrorResponse(res, 500, err.message || 'Error logging in');
    }
};

const logoutStore = async (req: Request, res: Response) => {
    // Implement logout logic (e.g., invalidate token or session)
    res.json({ message: 'Logout successful' });
};


export default {
    loginStore, logoutStore
}