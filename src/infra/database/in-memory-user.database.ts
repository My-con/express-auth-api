import type UserEntity from "../../domain/entities/user.entity";
import type { UserRepository } from "../../domain/repositories/user.repository";

export class InMemoryUserDatabase implements UserRepository {
    private users: UserEntity[] = [];

    async create(user: UserEntity): Promise<UserEntity> {
        let indexUser = this.users.push(user);

        return this.users[indexUser - 1] as UserEntity;
    }

    async findById(id: string): Promise<UserEntity | null> {
        let user = this.users.find(user => (user.id === id && user.isActive));

        return user ?? null;
    }

    async findByEmail(email: string): Promise<UserEntity | null> {
        const user = await this.users.find(user => user.email.getValue() === email);

        return Promise.resolve(user || null);
    }

    async update(user: UserEntity): Promise<UserEntity> {
        const index = this.users.findIndex(u => u.id === user.id && user.isActive);
        if (index === -1) {
            throw new Error("Usuário não encontrado");
        }
        
        this.users[index] = user;
        return Promise.resolve(user);
    }

    async delete(id: string): Promise<void> {
        const index = this.users.findIndex(user => user.id === id);
        if (index === -1) {
            throw new Error("Usuário não encontrado");
        }
        this.users[index]?.deactivate();
        return Promise.resolve();
    }

}