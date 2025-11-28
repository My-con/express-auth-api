import UserEntity from "../../domain/entities/user.entity";
import type { UserRepository } from "../../domain/repositories/user.repository";
import { Email } from "../../domain/value-objects/email";
import { Name } from "../../domain/value-objects/name";
import { Password } from "../../domain/value-objects/password";

export class CreateUserUseCase {
    constructor(private readonly userRepository: UserRepository) {}

    async execute(input: { name: string; email: string; password: string }) {
        const nameVO = Name.create(input.name);
        const emailVO = Email.create(input.email);
        const passwordVO = Password.create(input.password);

        const existingUser = await this.userRepository.findByEmail(emailVO.getValue());
        if (existingUser) {
            throw new Error("Email já está em uso");
        }

        const newUser = await UserEntity.create({
            name: nameVO,
            email: emailVO,
            password: passwordVO,
        });

        let createdUser : Partial<UserEntity> = await this.userRepository.create(newUser);

        return {
            id: createdUser.id,
            name: createdUser.name?.getValue(),
            email: createdUser.email?.getValue(),
        };
    }
}