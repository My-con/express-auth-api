export interface TokenService {
	generateAccessToken(payload: any): string;
	generateRefreshToken(payload: any): string;
    checkAccessToken(token: string): any;
    checkRefreshToken(token: string): any;
}
