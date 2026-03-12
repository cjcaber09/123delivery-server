import express from 'express';

const router = express.Router();
// import { storeController, menuController } from '../controller';
import { storeController } from '../controller/index';
// Stores Route

// GET /api/stores - Get all stores
router.get('/', storeController.getAllStores);
// POST /api/stores - Create a new store
router.post('/', storeController.createStore);
// GET /api/stores/:store_id - Get a store by ID
router.get('/:store_id', storeController.getStoreById);
// DELETE /api/stores/:store_id - Delete a store by ID
router.delete('/:store_id', storeController.deleteStoreById);
// Deactivate a store (soft delete) - PATCH /api/stores/:store_id/deactivate
router.patch('/:store_id/deactivate', storeController.deactivateStoreById);

// Store login - POST /api/stores/login

// Additional routes for users, orders, etc. can be added here
export default router;