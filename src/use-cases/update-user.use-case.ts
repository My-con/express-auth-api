import type UserEntity from '../domain/entities/user.entitie';
import type { UserRepository } from '../domain/repositories/user.repository';

export class UpdateUserUseCase {
	constructor(private readonly userRepository: UserRepository) {}

	async execute(
		id: string,
		update: { name: string; email: string }
	): Promise<UserEntity> {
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
        
		return await this.userRepository.update(user);
	}
}
