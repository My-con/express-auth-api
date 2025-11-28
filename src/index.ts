import express from 'express';
import { InMemoryUserDatabase } from './infra/database/in-memory-user.database';
import { CreateUserUseCase } from './application/use-cases/create-user.use-case';
import { FindUserByEmailUseCase } from './application/use-cases/find-user-by-email.use-case';
import { UpdateUserUseCase } from './application/use-cases/update-user.use-case';
import { LoginUserUseCase } from './application/use-cases/login-user.use-case';
import { JwtTokenService } from './infra/services/jwt-token.service';
import { RefreshTokenUserUseCase } from './application/use-cases/refresh-token-user.use-case';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const port = 3000;

const db = new InMemoryUserDatabase();
const tokenService = new JwtTokenService();

app.use(express.json());

app.get('/user', async (req, res) => {
	try {
		if (req.query.email) {
			const user = await new FindUserByEmailUseCase(db).execute(
				req.query.email as string
			);

			if (!user) {
				return res
					.status(404)
					.json({ message: 'Usuário não encontrado!' });
			}

			return res.json(user);
		}

		if (req.query.id) {
			const user = await db.findById(req.query.id as string);

			if (!user) {
				return res
					.status(404)
					.json({ message: 'Usuário não encontrado!' });
			}

			return res.json(user);
		}

		return res.sendStatus(400);
	} catch (error) {
		return res.status(500).json({ message: (error as Error).message });
	}
});

app.post('/user/create', async (req, res) => {
	try {
		let user = await new CreateUserUseCase(db).execute({
			name: req.body.name,
			email: req.body.email,
			password: req.body.password,
		});
		return res.status(201).json(user);
	} catch (error) {
		return res.status(500).json({ message: (error as Error).message });
	}
});

app.post('/user/update', async (req, res) => {
	try {
		let user = await new UpdateUserUseCase(db).execute(req.body.id, {
			name: req.body.name,
			email: req.body.email,
		});

		return res.status(201).json(user);
	} catch (error) {
		return res.status(500).json({ message: (error as Error).message });
	}
});

app.post('/login', async (req, res) => {
	try {
		res.json(
			await new LoginUserUseCase(db, tokenService).execute({
				email: req.body.email,
				password: req.body.password,
			})
		);
	} catch (error) {
		return res.status(500).json({ message: (error as Error).message });
	}
});

app.post('/refresh_token', async (req, res) => {
	try {
		res.json(
			await new RefreshTokenUserUseCase(db, tokenService).execute({
				token: req.body.token,
			})
		);
	} catch (error) {
		return res.status(500).json({ message: (error as Error).message });
	}
});

app.listen(port, () => {
	console.log(`Example app listening on port ${port}`);
});

export { app };
