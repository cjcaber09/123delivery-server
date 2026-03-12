import express from 'express';
const router = express.Router();
import { menuController } from '../controller/index';

// Menu items Route

// get menu items for a specific store (optional: filter by store_id) - GET /api/menu_items or GET /api/menu_items?store_id=1
// Create authentication middleware
router.get('/:store_id', menuController.getMenuItems);
// Create a new menu item - POST /api/menus/:store_id/create
router.post('/:store_id/create', menuController.createMenuItem);
// Update a menu item - PUT /api/menus/:menu_id
router.put('/:menu_id', menuController.updateMenuItem);
// Delete a menu item - DELETE /api/menus/:menu_id
router.delete('/:menu_id', menuController.deleteMenuItem);


export default router;