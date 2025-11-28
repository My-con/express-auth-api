import { Email } from '../value-objects/email';
import { Name } from '../value-objects/name';
import { Password } from '../value-objects/password';

export default class UserEntity {
	private constructor(
		public readonly id: string,
		public name: Name,
		public email: Email,
		private passwordHash: string,
		public isActive: boolean,
		public readonly createdAt: Date,
		public updatedAt: Date
	) {}

	static async  create(props: { name: Name; email: Email; password: Password }): Promise<UserEntity> {
		return new UserEntity(
			crypto.randomUUID(),
			props.name,
			props.email,
			await this.hashPassword(props.password.getValue()),
			true,
			new Date(),
			new Date()
		);
	}

    private static async hashPassword(raw: string): Promise<string> {
		const encoded = new TextEncoder().encode(raw);
		const buffer = await crypto.subtle.digest('SHA-256', encoded);

		return Array.from(new Uint8Array(buffer))
			.map(b => b.toString(16).padStart(2, '0'))
			.join('');
    }

	getPasswordHash(): string {
		return this.passwordHash;
	}

	changeEmail(newEmail: string) {
		this.email = Email.create(newEmail);
		this.updatedAt = new Date();
	}

	changeName(newName: string) {
		this.name = Name.create(newName);
		this.updatedAt = new Date();
	}

	deactivate() {
		this.isActive = false;
		this.updatedAt = new Date();
	}

	activate() {
		this.isActive = true;
		this.updatedAt = new Date();
	}

	async checkPassword(password: string): Promise<boolean> {
		const hash = await UserEntity.hashPassword(password);
		return this.passwordHash === hash;
	}
}
