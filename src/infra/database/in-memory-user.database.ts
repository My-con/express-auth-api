import type UserEntity from "../../domain/entities/user.entitie";
import type { UserRepository } from "../../domain/repositories/user.repository";

export class InMemoryUserDatabase implements UserRepository {
    private users: UserEntity[] = [];

    async create(user: UserEntity): Promise<UserEntity> {
        this.users.push(user);
        return user;
    }

    async findById(id: string): Promise<UserEntity | null> {
        let user = this.users.find(user => user.id === id);

        return user ?? null;
    }
    async findByEmail(email: string): Promise<UserEntity | null> {
        const user = this.users.find(user => user.email.getValue() === email);

        return Promise.resolve(user || null);
    }

    update(user: UserEntity): Promise<UserEntity> {
        const index = this.users.findIndex(u => u.id === user.id);
        if (index === -1) {
            throw new Error("Usuário não encontrado");
        }
        this.users[index] = user;
        return Promise.resolve(user);
    }

    delete(id: string): Promise<void> {
        const index = this.users.findIndex(user => user.id === id);
        if (index === -1) {
            throw new Error("Usuário não encontrado");
        }
        this.users[index]?.deactivate();
        return Promise.resolve();
    }

}