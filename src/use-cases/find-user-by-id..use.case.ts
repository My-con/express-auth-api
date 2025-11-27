import type UserEntity from "../domain/entities/user.entitie";
import type { UserRepository } from "../domain/repositories/user.repository";

export class FindUserByIdUseCase {
    constructor(private readonly userRepository: UserRepository) {}

    async execute(id: string): Promise<Partial<UserEntity> | null> {
        let user: Partial<UserEntity> | null = await this.userRepository.findById(id);

        delete user?.passwordHash;
        
        return user;
    }
}