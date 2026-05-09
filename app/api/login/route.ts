import { NextRequest, NextResponse } from 'next/server';
import { LoginSchema } from '@/lib/validators';
import { comparePassword, generateToken } from '@/lib/auth';
import { getUser } from '@/lib/db';

export async function POST(request: NextRequest) {
	try {
		const body = await request.json();

		// Validate input
		const validatedData = LoginSchema.parse(body);

		// Find user by email
		const user = await getUser(validatedData.email);
		if (!user) {
			return NextResponse.json(
				{ error: 'Invalid email or password' },
				{ status: 401 }
			);
		}

		// Compare password
		const isPasswordValid = await comparePassword(
			validatedData.password,
			user.password_hash
		);
		if (!isPasswordValid) {
			return NextResponse.json(
				{ error: 'Invalid email or password' },
				{ status: 401 }
			);
		}

		// Generate JWT token
		const token = generateToken(user.id, user.email);

		// Return success response with user data
		return NextResponse.json(
			{
				success: true,
				message: 'Login successful!',
				user: {
					id: user.id,
					email: user.email,
					firstName: user.first_name,
					lastName: user.last_name,
					company: user.company,
					role: user.role,
				},
				token,
			},
			{ status: 200 }
		);
	} catch (error: unknown) {
		console.error('Login error:', error);

		// Handle Zod validation errors
		if (error instanceof Error && error.message.includes('validation')) {
			return NextResponse.json(
				{ error: error.message },
				{ status: 400 }
			);
		}

		return NextResponse.json(
			{ error: 'Login failed. Please try again.' },
			{ status: 500 }
		);
	}
}
