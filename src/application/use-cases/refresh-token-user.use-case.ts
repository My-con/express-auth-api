import UserEntity from '../../domain/entities/user.entity';
import { UserRepository } from '../../domain/repositories/user.repository';
import { TokenService } from '../services/token.service';

export class RefreshTokenUserUseCase {
	constructor(private db: UserRepository, private tokenService: TokenService) {}

	async execute(payload: { token: string }) {
		
		let decoded = this.tokenService.checkRefreshToken(payload.token); 

		const user: Partial<UserEntity> | null = await this.db.findById(
			decoded.id
		);

		if (!user) {
			throw new Error('Usuário não encontrado!');
		}

		if (
			user
		) {

			return {
				name: user.name?.getValue(),
				email: user.email?.getValue(),
				token: this.tokenService.generateAccessToken({id: user.id}),
                refreshToken: this.tokenService.generateRefreshToken({id: user.id}),
			};
		}

		return user;
	}
}
