import joi from 'joi';
import { Request, Response } from 'express';
import { CreateMenuItem } from '../types/menu';
import { LoginInput } from '../models/user';

// Validation schema for creating a store
const createStoreSchema = joi.object({
    store_name: joi.string().min(3).max(100).required(),
    store_username: joi.string().min(3).max(30).required(),
    store_password: joi.string().min(6).required(),
    store_retry_password: joi.string().min(6).required().valid(joi.ref('store_password')).messages({
        'any.only': 'Passwords do not match',
    }),
    description: joi.string().max(255).optional(),
    modified_at: joi.date().default(() => new Date()),
});

const menuSchema = joi.object({
    menu_label: joi.string().min(1).max(100).required(),
    menu_price: joi.number().positive().precision(2).required(),
    menu_description: joi.string().max(255).optional(),
    store_id: joi.number().integer().positive().required(),
    menu_category: joi.array().items(joi.string().max(50)).optional(),
    modifiedAt: joi.date().default(Date.now),
});

// Middleware to validate store creation data
const validateCreateStore = (req: Request, res: Response) => {
    const { error } = createStoreSchema.validate(req.body);
    if (error) {
        return res.status(400).json({ message: error.details?.[0]?.message || "Validation error" });
    }
    return { value: req.body };
};

const validateCreateMenuItem = (menuData: CreateMenuItem, res: Response) => {
    const { error } = menuSchema.validate(menuData);
    if (error) {
        return res.status(400).json({ message: error.details?.[0]?.message || "Validation error" });
    }
    return { value: menuData };
};

const validateUserRegistration = (req: Request, res: Response, next: Function) => {
    const schema = joi.object({
        username: joi.string().min(3).max(30).required(),
        password: joi.string().min(6).required(),
        email: joi.string().email().required(),
        confirm_password: joi.string().min(6).required().valid(joi.ref('password')).messages({
            'any.only': 'Passwords do not match',
        }),
    });
    const { error } = schema.validate(req.body);
    // if there's an error, send a 400 response with the error message
    if (error) {
        return res.status(400).json({ message: error.details?.[0]?.message || "Validation error" });
    }
    next();
};

const validateUserLogin = (req: Request<{}, {}, LoginInput>, res: Response, next: Function) => {
    const schema = joi.object({
        username: joi.string().min(3).max(30).required(),
        password: joi.string().min(6).required(),
    });
    const { error } = schema.validate(req.body);
    if (error) {
        return res.status(400).json({ message: error.details?.[0]?.message || "Validation error" });
    }
    next();
};

export default {
    validateCreateStore,
    validateCreateMenuItem,
    validateUserRegistration,
    validateUserLogin
};