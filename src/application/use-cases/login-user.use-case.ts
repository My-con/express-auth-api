import UserEntity from '../../domain/entities/user.entity';
import { UserRepository } from '../../domain/repositories/user.repository';
import { TokenService } from '../services/token.service';

export class LoginUserUseCase {
	constructor(private db: UserRepository, private tokenService: TokenService) {}

	async execute(payload: {email: string, password: string}) {
		const user: Partial<UserEntity> | null = await this.db.findByEmail(
			payload.email
		);

		if (!user) {
			throw new Error('Usuário não encontrado!');
		}

		if (
			user &&
			typeof user.checkPassword === 'function' &&
			(await user.checkPassword(payload.password))
		) {

			return {
				name: user.name?.getValue(),
				email: user.email?.getValue(),
				token: this.tokenService.generateAccessToken({id: user.id}),
                refreshToken: this.tokenService.generateRefreshToken({id: user.id}),
			};
		}else {
			throw new Error('Senha inválida!');
		}
	}
}
