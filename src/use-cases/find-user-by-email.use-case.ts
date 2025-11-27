import type UserEntity from '../domain/entities/user.entitie';
import type { UserRepository } from '../domain/repositories/user.repository';
import { Email } from '../domain/value-objects/email';

export class FindUserByEmailUseCase {
	constructor(private readonly userRepository: UserRepository) {}

	async execute(email: string): Promise<Partial<UserEntity> | null> {
		const emailVO = Email.create(email);

		const user: Partial<UserEntity> | null = await this.userRepository.findByEmail(emailVO.getValue());
		delete user?.passwordHash;

		return user;
	}
}
