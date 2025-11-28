import type UserEntity from "../entities/user.entity";

export interface UserRepository {
    create(user: UserEntity): Promise<UserEntity>;
    findById(id: string): Promise<UserEntity | null>;
    findByEmail(email: string): Promise<UserEntity | null>;
    update(user: UserEntity): Promise<UserEntity>;
    delete(id: string): Promise<void>;
}