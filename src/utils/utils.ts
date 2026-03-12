import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

const sendErrorResponse = (res: any, statusCode: number, message: string) => {
    return res.status(statusCode ? statusCode : 500).json({ message });
}

const hashPassword = async (password: string): Promise<string> => {
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);
    return hashedPassword;
};

const generateToken = (payload: any): string => {
    let token = jwt.sign(payload, process.env.JWT_SECRET!);
    return token;
};
const comparePassword = async (password: string, hashedPassword: string): Promise<boolean> => {
    return await bcrypt.compare(password, hashedPassword);
};

export default {
    sendErrorResponse,
    hashPassword,
    generateToken,
    comparePassword
};