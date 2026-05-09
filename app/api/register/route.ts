import { NextRequest, NextResponse } from 'next/server';
import { RegisterSchema } from '@/lib/validators';
import { hashPassword, generateToken } from '@/lib/auth';
import { createUser, getUser } from '@/lib/db';

export async function POST(request: NextRequest) {
	try {
		const body = await request.json();

		// Validate input
		const validatedData = RegisterSchema.parse(body);

		// Check if user already exists
		const existingUser = await getUser(validatedData.email);
		if (existingUser) {
			return NextResponse.json(
				{ error: 'Email already registered' },
				{ status: 400 }
			);
		}

		// Hash password
		const passwordHash = await hashPassword(validatedData.password);

		// Create user in database
		const newUser = await createUser({
			firstName: validatedData.firstName,
			lastName: validatedData.lastName,
			email: validatedData.email,
			passwordHash,
			phone: validatedData.phone,
			company: validatedData.company,
			role: validatedData.role,
		});

		// Generate JWT token
		const token = generateToken(newUser.id, newUser.email);

		// Return success response
		return NextResponse.json(
			{
				success: true,
				message: 'Registration successful!',
				user: {
					id: newUser.id,
					email: newUser.email,
					firstName: newUser.first_name,
					lastName: newUser.last_name,
					company: newUser.company,
				},
				token,
			},
			{ status: 201 }
		);
	} catch (error: unknown) {
		console.error('Registration error:', error);

		// Handle Zod validation errors
		if (error instanceof Error && error.message.includes('validation')) {
			return NextResponse.json(
				{ error: error.message },
				{ status: 400 }
			);
		}

		// Handle duplicate email constraint
		if (
			error instanceof Error &&
			error.message.includes('duplicate key')
		) {
			return NextResponse.json(
				{ error: 'Email already registered' },
				{ status: 400 }
			);
		}

		return NextResponse.json(
			{ error: 'Registration failed. Please try again.' },
			{ status: 500 }
		);
	}
}
