import type UserEntity from '../../domain/entities/user.entity';
import type { UserRepository } from '../../domain/repositories/user.repository';
import { Email } from '../../domain/value-objects/email';

export class FindUserByEmailUseCase {
	constructor(private readonly userRepository: UserRepository) {}

	async execute(email: string): Promise<any> {
		const emailVO = Email.create(email);

		const user: Partial<UserEntity> | null = await this.userRepository.findByEmail(emailVO.getValue());

		return user ?{
			id: user.id,
			name: user.name?.getValue(),
			email: user.email?.getValue(),
			createdAt: user.createdAt,
			updatedAt: user.updatedAt,
		} : null;
	}
}
