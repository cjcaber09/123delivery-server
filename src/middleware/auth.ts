import utils from '../utils/utils';
import { Request, Response } from 'express';
import jwt from "jsonwebtoken";

const authenticateToken = (req: Request, res: Response, next: any) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];
    if (!token) return utils.sendErrorResponse(res, 401, 'Access token is missing');
    let verify: any = jwt.verify(token, process.env.JWT_SECRET!, (err, user: any) => {
        // authenticate if the same store_id.
        req.body.user = user;
        next();
        return utils.sendErrorResponse(res, 403, 'User mismatch');
    });
    if (verify instanceof Error) {
        return utils.sendErrorResponse(res, 403, 'Invalid access token');
    }
    return verify;
};


const generateToken = (payload: any) => {
    return jwt.sign(payload, process.env.JWT_SECRET!);
}

export default {
    authenticateToken,
    generateToken,
};