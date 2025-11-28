import { create } from 'domain';
import type UserEntity from '../../domain/entities/user.entity';
import type { UserRepository } from '../../domain/repositories/user.repository';

export class UpdateUserUseCase {
	constructor(private readonly userRepository: UserRepository) {}

	async execute(
		id: string,
		update: { name: string; email: string }
	): Promise<any> {
		const user = await this.userRepository.findById(id);

		if (!user) {
			throw new Error('Usuário não encontrado');
		}

        if (update.email && update.email !== user.email!.getValue()) {
            const existingUser = await this.userRepository.findByEmail(update.email);
            if (existingUser) {
                throw new Error('Email já está em uso por outro usuário');
            }
            
            user.changeEmail(update.email);
        }

        if (update.name) {
            user.changeName(update.name);
        }
		const updatedUser = await this.userRepository.update(user);
		
		return {
			id: updatedUser.id,
			name: updatedUser.name.getValue(),
			email: updatedUser.email.getValue(),
			createdAt: updatedUser.createdAt,
			updatedAt: updatedUser.updatedAt,
		}
	}
}
