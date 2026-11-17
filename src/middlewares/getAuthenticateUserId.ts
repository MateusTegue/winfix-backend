import jwt from "jsonwebtoken";
import { NotAuthorizedError } from "../helpers/exceptions-errors";

const getAuthenticatedUserId = (authorization: string | undefined): string => {
    const [scheme, token] = authorization?.split(/\s+/, 2) ?? [];
    if (scheme?.toLowerCase() !== "bearer" || !token) {
        throw new NotAuthorizedError("Se requiere un token Bearer válido");
    }

    const jwtSecret = process.env.JWT_SECRET;
    if (!jwtSecret) {
        throw new Error("JWT_SECRET is not configured");
    }

    try {
        const payload = jwt.verify(token, jwtSecret);
        if (typeof payload === "string" || typeof payload.id !== "string") {
            throw new NotAuthorizedError("El token no contiene un usuario válido");
        }
        return payload.id;
    } catch (error) {
        if (error instanceof NotAuthorizedError) throw error;
        throw new NotAuthorizedError("El token no es válido o expiró");
    }
};

export default getAuthenticatedUserId;