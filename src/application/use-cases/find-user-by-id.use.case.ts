import type UserEntity from "../../domain/entities/user.entity";
import type { UserRepository } from "../../domain/repositories/user.repository";

export class FindUserByIdUseCase {
    constructor(private readonly userRepository: UserRepository) {}

    async execute(id: string): Promise<any> {
        let user = await this.userRepository.findById(id);
        
        return user ? {
            id: user.id,
            name: user.name?.getValue(),
            email: user.email?.getValue(),
            createdAt: user.createdAt,
            updatedAt: user.updatedAt,
        } : null;
    }
}