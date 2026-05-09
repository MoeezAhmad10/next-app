'use client';

import { useState } from 'react';
import Link from 'next/link';

interface LoginFormData {
	email: string;
	password: string;
	rememberMe: boolean;
}

const SignIn = () => {
	const [formData, setFormData] = useState<LoginFormData>({
		email: '',
		password: '',
		rememberMe: false,
	});

	const [errors, setErrors] = useState<Record<string, string | undefined>>({});
	const [isLoading, setIsLoading] = useState(false);
	const [successMessage, setSuccessMessage] = useState('');
	const [showSuccessModal, setShowSuccessModal] = useState(false);

	const validateForm = (): boolean => {
		const newErrors: Record<string, string | undefined> = {};

		if (!formData.email.trim()) {
			newErrors.email = 'Email is required';
		} else if (!/\S+@\S+\.\S+/.test(formData.email)) {
			newErrors.email = 'Email is invalid';
		}
		if (!formData.password) {
			newErrors.password = 'Password is required';
		} else if (formData.password.length < 6) {
			newErrors.password = 'Password must be at least 6 characters';
		}

		setErrors(newErrors);
		return Object.keys(newErrors).length === 0;
	};

	const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const { name, value, type } = e.target;
		const newValue = type === 'checkbox' ? (e.target as HTMLInputElement).checked : value;

		setFormData((prev) => ({
			...prev,
			[name]: newValue,
		}));

		if (errors[name as keyof LoginFormData]) {
			setErrors((prev) => ({
				...prev,
				[name]: undefined,
			}));
		}
	};

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();

		if (!validateForm()) {
			return;
		}

		setIsLoading(true);
		try {
			const response = await fetch('/api/login', {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json',
				},
				body: JSON.stringify(formData),
			});

			if (response.ok) {
				setSuccessMessage('Login successful! Welcome back!');
				setShowSuccessModal(true);
				setFormData({
					email: '',
					password: '',
					rememberMe: false,
				});
			} else {
				setErrors({ email: 'Invalid email or password' });
			}
		} catch (error: unknown) {
			console.error('Login error:', error);
			setErrors({ email: 'An error occurred. Please try again.' });
		} finally {
			setIsLoading(false);
		}
	};

	return (
		<>
			<section className="bg-gradient-to-br from-blue-50 to-indigo-100 py-16 sm:py-20">
				<div className="mx-auto w-full max-w-2xl px-6 sm:px-10 lg:px-16">
					<div className="rounded-2xl bg-white shadow-xl p-8">

						<h2 className="text-2xl font-bold text-slate-900 mb-2">Sign In</h2>
						<p className="text-slate-600 mb-6">
							Welcome back! Enter your credentials to access your account.
						</p>

						{successMessage && (
							<div className="mb-6 p-4 bg-green-100 border border-green-400 text-green-700 rounded-lg">
								✓ {successMessage}
							</div>
						)}

						<form onSubmit={handleSubmit} className="space-y-4">

							{/* Email */}
							<div>
								<label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1">
									Email Address *
								</label>
								<input
									type="email"
									id="email"
									name="email"
									value={formData.email}
									onChange={handleChange}
									className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
										errors.email ? 'border-red-500' : 'border-slate-300'
									}`}
									placeholder="you@example.com"
								/>
								{errors.email && (
									<p className="text-red-500 text-sm mt-1">{errors.email}</p>
								)}
							</div>

							{/* Password */}
							<div>
								<label htmlFor="password" className="block text-sm font-medium text-slate-700 mb-1">
									Password *
								</label>
								<input
									type="password"
									id="password"
									name="password"
									value={formData.password}
									onChange={handleChange}
									className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
										errors.password ? 'border-red-500' : 'border-slate-300'
									}`}
									placeholder="••••••••"
								/>
								{errors.password && (
									<p className="text-red-500 text-sm mt-1">{errors.password}</p>
								)}
							</div>

							{/* Remember Me & Forgot Password */}
							<div className="flex items-center justify-between">
								<label className="flex items-center gap-2">
									<input
										type="checkbox"
										id="rememberMe"
										name="rememberMe"
										checked={formData.rememberMe}
										onChange={handleChange}
										className="w-4 h-4 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
									/>
									<span className="text-sm text-slate-700">Remember me</span>
								</label>
								<Link href="/forgot-password" className="text-sm text-blue-600 hover:underline font-medium">
									Forgot password?
								</Link>
							</div>

							{/* Submit Button */}
							<button
								type="submit"
								disabled={isLoading}
								style={{
									width: '100%',
									backgroundColor: isLoading ? '#94a3b8' : '#2563eb',
									color: '#ffffff',
									fontWeight: 'bold',
									padding: '12px 16px',
									borderRadius: '8px',
									border: 'none',
									cursor: isLoading ? 'not-allowed' : 'pointer',
									fontSize: '16px',
									marginTop: '16px',
									display: 'block',
								}}
							>
								{isLoading ? 'Signing in...' : 'Sign In'}
							</button>

							{/* Sign Up Link */}
							<p className="text-center text-sm text-slate-600">
								Don&apos;t have an account?{' '}
								<Link href="/getstarted" className="text-blue-600 hover:underline font-medium">
									Create one now
								</Link>
							</p>

						</form>

					</div>
				</div>
			</section>

			{/* Success Modal */}
			{showSuccessModal && (
				<div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
					<div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full text-center animate-bounce">
						{/* Success Icon */}
						<div className="mb-4 flex justify-center">
							<div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
								<span className="text-4xl">✓</span>
							</div>
						</div>

						{/* Success Message */}
						<h3 className="text-2xl font-bold text-gray-800 mb-2">Success!</h3>
						<p className="text-gray-600 mb-6">{successMessage}</p>

						{/* Redirect Message */}
						<p className="text-sm text-gray-500 mb-6">
							You are now logged in. Enjoy exploring!
						</p>
{/* /////////////////////////////// */}
						{/* Close Button */}
						<button
							onClick={() => setShowSuccessModal(false)}
							className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg transition duration-200"
						>
							Got it!
						</button>
					</div>
				</div>
			)}
		</>
	);
};

export default SignIn;