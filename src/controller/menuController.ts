import utils from "../utils/utils";
import db from "../db";
import validation from "../middleware/validation";
import menuServices from "../services/menuServices";
import { Request, Response } from "express";
import { MenuParams, CreateMenuItem, StoreParams } from '../types/menu'

const getMenuItems = async (req: Request<StoreParams, any, any, any>, res: Response) => {
    try {
        const { store_id } = req.params;
        // If store_id is provided, fetch store info for that store, otherwise return null
        const storeInfo = store_id ? await db.getRecordById('stores', { store_id }) : null;
        if (store_id && !storeInfo) return utils.sendErrorResponse(res, 404, 'Store not found');
        // menu items query { menu_label, menu_price, menu_description, store_id, menu_category }
        // return menu items along with store info if store_id is provided
        // pagination parameters
        const { page = 1, limit = 10 } = req.query;
        const menuItems = await menuServices.paginatedMenuItems(store_id, page, limit);
        return res.status(200).json({ store: storeInfo, menu_items: menuItems });
    } catch (err) {
        console.error(err);
        utils.sendErrorResponse(res, 500, 'Error fetching menu items');
    }
};

const createMenuItem = async (req: Request<{}, {}, CreateMenuItem>, res: Response) => {
    try {
        // variable destructuring for validation
        let { menu_label, menu_price, menu_description, menu_category } = req.body;
        const store_id = req.body.store_id;
        const schema: any = validation.validateCreateMenuItem({ menu_label, menu_price, menu_description, menu_category, store_id }, res);
        if (schema.error) return utils.sendErrorResponse(res, 400, schema.error.details[0].message);
        const newMenuItem = await db.createRecord('menu', { menu_label, menu_price, menu_description, store_id, menu_category });
        res.status(201).json(newMenuItem);
    } catch (err: any) {
        utils.sendErrorResponse(res, 500, err.message || 'Error creating menu item');
    }
};

const updateMenuItem = async (req: Request<MenuParams, {}, CreateMenuItem>, res: Response) => {
    try {
        // authenticate ownership
        const { menu_id } = req.params;
        const menuItem = await db.getRecordById('menu', { menu_id });
        if (!menuItem) return utils.sendErrorResponse(res, 404, 'Menu item not found');
        // Validate input data
        // Destructure values from body
        let modifiedAt = new Date();
        const store_id = menuItem.store_id;
        let { menu_label, menu_price, menu_description, menu_category } = req.body;
        const schema: any = validation.validateCreateMenuItem({ menu_label, menu_price, menu_description, menu_category, store_id, modifiedAt }, res);
        if (schema.error) return utils.sendErrorResponse(res, 400, schema.error.details[0].message);
        const updatedMenuItem = await db.updateRecord('menu', { menu_id }, { menu_label, menu_price, menu_description, menu_category, modifiedAt });
        res.json(updatedMenuItem);
    }
    catch (err) {
        utils.sendErrorResponse(res, 500, 'Error updating menu item');
    }
};
const deleteMenuItem = async (req: Request<MenuParams, {}, any>, res: Response) => {
    // validate ownership
    try {
        const { menu_id } = req.params;
        const menuItem = await db.getRecordById('menu', { menu_id });
        if (!menuItem) return utils.sendErrorResponse(res, 404, 'Menu item not found');
        let deletedMenuItem = await menuServices.softDeleteRecord('menu', menu_id);
        res.status(204).send({ message: 'Menu item deleted successfully', deletedMenuItem });
    } catch (err) {
        utils.sendErrorResponse(res, 500, 'Error deleting menu item');
    }
};

export default {
    deleteMenuItem,
    updateMenuItem,
    createMenuItem,
    getMenuItems
}