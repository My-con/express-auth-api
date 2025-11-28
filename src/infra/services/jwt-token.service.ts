import jwt from 'jsonwebtoken';
import { TokenService } from '../../application/services/token.service';

export class JwtTokenService implements TokenService {
    checkAccessToken(token: string) {
        try {
            return jwt.verify(token, process.env.JWT_SECRET!);
        } catch (error: any) {
            if (error.name === "TokenExpiredError") {
                throw new Error("ACCESS_TOKEN_EXPIRED");
            }
            throw new Error("INVALID_ACCESS_TOKEN");
        }
    }
    
    checkRefreshToken(token: string) {
        try {
            return jwt.verify(token, process.env.JWT_REFRESH_SECRET!);
        } catch (error: any) {
            if (error.name === "TokenExpiredError") {
                throw new Error("REFRESH_TOKEN_EXPIRED");
            }
            throw new Error("INVALID_REFRESH_TOKEN");
        }
    }

	generateAccessToken(payload: any): string {
		return jwt.sign(payload, process.env.JWT_SECRET!, {
			expiresIn: '15m',
		});
	}

	generateRefreshToken(payload: any): string {
		return jwt.sign(payload, process.env.JWT_REFRESH_SECRET!, {
			expiresIn: '7d',
		});
	}
}
