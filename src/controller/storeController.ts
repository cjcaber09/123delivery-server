import models from "../db";
import auth from "../middleware/auth";
import validation from "../middleware/validation";
import storeServices from "../services/storeServices";
import utils from "../utils/utils";
import bcrypt from 'bcrypt';
import { Request, Response } from "express";


const getAllStores = async (req: Request, res: Response) => {
    try {
        const stores = await storeServices.getActiveStore('stores');
        if (!stores) return utils.sendErrorResponse(res, 404, 'No stores found');
        res.json(stores);
    } catch (err) {
        utils.sendErrorResponse(res, 500, 'Error fetching stores');
    }
};

const createStore = async (req: Request, res: Response) => {
    try {
        // Validate input data
        const schema: any = validation.validateCreateStore(req, res);
        if (schema.error) return utils.sendErrorResponse(res, 400, schema.error.details[0].message);
        // Check for duplicate username
        if (await storeServices.getRecordByUsername('stores', schema.value.store_username)) {
            return utils.sendErrorResponse(res, 400, 'Username already exists');
        }
        const { store_password, store_name, store_username, description } = schema.value;
        const newStore = await models.createRecord('stores', { store_password, store_name, store_username, description });
        // create store_contacts record with the same store_id as the new store.
        const { store_id } = newStore;
        const { contact_name, contact_email, contact_phone } = req.body;
        await models.createRecord('store_contacts', { store_id, contact_name, contact_email, contact_phone });
        res.status(201).json(newStore);
    } catch (err: any) {
        utils.sendErrorResponse(res, 500, err.message || 'Error creating store');
    }
};
const getStoreById = async (req: Request, res: Response) => {
    try {
        const store = await models.getRecordById('stores', req.params);
        if (!store) return utils.sendErrorResponse(res, 404, 'Store not found');
        res.json(store);
    } catch (err) {
        utils.sendErrorResponse(res, 500, 'Error fetching store');
    }
};
const deleteStoreById = async (req: Request, res: Response) => {
    try {
        const deletedStore = await models.deleteRecord('stores', req.params);
        if (!deletedStore) return utils.sendErrorResponse(res, 404, 'Store not found');
        res.json(deletedStore);
    }
    catch (err) {
        utils.sendErrorResponse(res, 500, 'Error deleting store');
    }
};
const deactivateStoreById = async (req: Request, res: Response) => {
    try {
        const store = await models.getRecordById('stores', req.params);
        if (!store) return utils.sendErrorResponse(res, 404, 'Store not found');
        const updatedStore = await models.updateRecord('stores', req.params, { is_active: false });
        res.json(updatedStore);
    }
    catch (err) {
        utils.sendErrorResponse(res, 500, 'Error deactivating store');
    }
};
const loginStore = async (req: Request, res: Response) => {
    const { store_username, store_password } = req.body;
    try {
        const store = await storeServices.getRecordByUsername('stores', store_username);
        if (!store) return utils.sendErrorResponse(res, 404, 'Store not found');
        // Implement password verification (e.g., using bcrypt)
        const isPasswordValid = await bcrypt.compare(store_password, store.store_password);
        if (!isPasswordValid) return utils.sendErrorResponse(res, 401, 'Invalid credentials');
        // Generate and return a token or session here if needed. For now, just return a success message.
        const token = auth.generateToken({ store_id: store.store_id, store_username: store.store_username });
        console.log('Login successful:', { store_id: store.store_id, store_username: store.store_username });
        res.json({ message: 'Login successful', store: { store_id: store.store_id, store_username: store.store_username }, token });
    } catch (err: any) {
        utils.sendErrorResponse(res, 500, err.message || 'Error logging in');
    }
}

const logoutStore = async (req: Request, res: Response) => {
    // Implement logout logic (e.g., invalidate token or session)
    res.json({ message: 'Logout successful' });
};

export default {
    getAllStores,
    createStore,
    getStoreById,
    deleteStoreById,
    deactivateStoreById,
    loginStore,
    logoutStore,
};