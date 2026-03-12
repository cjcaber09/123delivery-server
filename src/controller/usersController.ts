import { Request, Response } from "express";
import models from '../db';
import { LoginInput } from 'models/user';
import utils from '../utils/utils';

const registerUser = async (req: Request, res: Response) => {
    // when registering we need a couple of things
    let { username, password, email } = req.body;
    // check if data already exists in the database
    let user = await models.getRecordByWhereClause('users', 'username = $1', [username]);
    if (user) return utils.sendErrorResponse(res, 400, 'Username already exists');
    user = await models.getRecordByWhereClause('users', 'email = $1', [email]);
    if (user) return utils.sendErrorResponse(res, 400, 'Email already exists');
    // 3. hash the password before storing it in the database
    password = await utils.hashPassword(password);
    // 4. store the user data in the database
    await models.createRecord('users', { username, password, email });
    // create a token or session here if needed. For now, just return a success message.
    // once added, add delivery address and payment method records with the same user_id as the new user.
    const {
        house, city, zip, street, contact_name, contact_phone, default_address
    } = req.body.delivery_address || {};

    if (house && city && zip && street && contact_name && contact_phone) {
        await models.createRecord('delivery_addresses', {
            user_id: user.user_id,
            house,
            city,
            zip,
            street,
            contact_name,
            contact_phone,
            default_address: default_address || false
        });
    }
    const token = utils.generateToken({ username, email });
    res.json({ message: 'User registration successful', token });
}

const loginUser = async (req: Request<{}, {}, LoginInput>, res: Response) => {
    const { username, password } = req.body;
    try {
        const user = await models.getRecordByWhereClause('users', 'username = $1', [username]);
        if (!user) return utils.sendErrorResponse(res, 404, 'User not found');
        // Implement password verification (e.g., using bcrypt)
        const isPasswordValid = await utils.comparePassword(password, user.password);
        if (!isPasswordValid) return utils.sendErrorResponse(res, 401, 'Invalid credentials');
        // Generate a token or session here if needed
        const token = utils.generateToken({ username, email: user.email });
        res.json({ message: 'Login successful', token });
    } catch (error) {
        return utils.sendErrorResponse(res, 500, 'Internal server error');
    }
};


const disableUser = async (req: Request, res: Response) => {
    const { username } = req.params;
    try {
        const user = await models.getRecordByWhereClause('users', 'username = $1', [username]);
        if (!user) return utils.sendErrorResponse(res, 404, 'User not found');
        await models.updateRecord('users', { username }, { is_active: false });
        res.json({ message: 'User disabled successfully' });
    } catch (error) {
        return utils.sendErrorResponse(res, 500, 'Internal server error');
    }
};
export default {
    registerUser,
    loginUser,
    disableUser
}