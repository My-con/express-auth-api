import request from 'supertest';
import { app } from './index';

describe('User API', () => {
	it('should create a new user', async () => {
		const res = await request(app).post('/user/create').send({
			name: 'Maycon Douglas',
			email: 'john@example.com',
			password: 'Abc12345!',
		});

		expect(res.status).toBe(201);
		expect(res.body).toHaveProperty('id');
		expect(res.body.passwordHash).toBe(undefined);
	});

	it('should find user by email', async () => {
		const res = await request(app)
			.get('/user')
			.query({ email: 'john@example.com' });

		expect(res.status).toBe(200);
		expect(res.body.email).toBe('john@example.com');
		expect(res.body.passwordHash).toBe(undefined);
	});

	it('should return 404 if user not found', async () => {
		const res = await request(app)
			.get('/user')
			.query({ email: 'unknown@example.com' });

		expect(res.status).toBe(404);
	});

	it('should return 400 if no email or id is provided', async () => {
		const res = await request(app).get('/user');
		expect(res.status).toBe(400);
	});

	it('should update a user', async () => {
		const createRes = await request(app).post('/user/create').send({
			name: 'Old Name',
			email: 'old@example.com',
			password: 'Abc12345!',
		});

		expect(createRes.body.passwordHash).toBe(undefined);

		const updateRes = await request(app).post('/user/update').send({
			id: createRes.body.id,
			name: 'New Name',
			email: 'new@example.com',
		});

		expect(updateRes.status).toBe(201);
		expect(updateRes.body.name).toBe('New Name');
		expect(updateRes.body.email).toBe('new@example.com');
    	expect(updateRes.body.passwordHash).toBe(undefined);
	});

	it ('Login and refresh token tests', async () => {
		const loginRes = await request(app).post('/login').send({
			email: 'new@example.com',
			password: 'Abc12345!',
		});

		expect(loginRes.body.token).toBeDefined();
		expect(loginRes.body.refreshToken).toBeDefined();

		const refreshRes = await request(app).post('/refresh_token').send({
			token: loginRes.body.refreshToken,
		});

		expect(refreshRes.body.token).toBeDefined();
		expect(refreshRes.body.refreshToken).toBeDefined();
	})
});
