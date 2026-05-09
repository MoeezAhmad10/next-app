'use client';

import { useState } from 'react';

interface RegistrationStep {
	title: string;
	description: string;
	features: string[];
	icon: string;
}

interface FormData {
	firstName: string;
	lastName: string;
	email: string;
	password: string;
	confirmPassword: string;
	phone: string;
	company: string;
	role: string;
	agree: boolean;
}

const registrationSteps: RegistrationStep[] = [
	{
		title: 'Account Setup',
		description: 'Create your profile with basic information and secure credentials.',
		features: ['Email verification', 'Secure password', 'Profile completion'],
		icon: '🔐',
	},
	{
		title: 'Company Details',
		description: 'Tell us about your organization to personalize your experience.',
		features: ['Company name', 'Industry selection', 'Team size'],
		icon: '🏢',
	},
	{
		title: 'Ready to Go',
		description: 'Your account is all set. Start exploring and unlock your potential.',
		features: ['Dashboard access', 'Quick tutorials', '24/7 support'],
		icon: '🚀',
	},
];

const GetStarted = () => {
	const [formData, setFormData] = useState<FormData>({
		firstName: '',
		lastName: '',
		email: '',
		password: '',
		confirmPassword: '',
		phone: '',
		company: '',
		role: 'Professional',
		agree: false,
	});

	const [errors, setErrors] = useState<Record<string, string | undefined>>({});
	const [isLoading, setIsLoading] = useState(false);
	const [successMessage, setSuccessMessage] = useState('');
	const [showSuccessModal, setShowSuccessModal] = useState(false);

	const validateForm = (): boolean => {
		const newErrors: Record<string, string | undefined> = {};

		if (!formData.firstName.trim()) {
			newErrors.firstName = 'First name is required';
		}
		if (!formData.lastName.trim()) {
			newErrors.lastName = 'Last name is required';
		}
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
		if (formData.password !== formData.confirmPassword) {
			newErrors.confirmPassword = 'Passwords do not match';
		}
		if (!formData.phone.trim()) {
			newErrors.phone = 'Phone number is required';
		}
		if (!formData.company.trim()) {
			newErrors.company = 'Company name is required';
		}
		if (!formData.agree) {
			newErrors.agree = 'You must agree to the terms';
		}

		setErrors(newErrors);
		return Object.keys(newErrors).length === 0;
	};

	const handleChange = (
		e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
	) => {
		const { name, value, type } = e.target;
		const newValue = type === 'checkbox' ? (e.target as HTMLInputElement).checked : value;

		setFormData((prev) => ({
			...prev,
			[name]: newValue,
		}));

		if (errors[name as keyof FormData]) {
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
			const response = await fetch('/api/register', {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json',
				},
				body: JSON.stringify(formData),
			});

			if (response.ok) {
				setSuccessMessage('Registration successful! Welcome aboard!');
				setShowSuccessModal(true);
				setFormData({
					firstName: '',
					lastName: '',
					email: '',
					password: '',
					confirmPassword: '',
					phone: '',
					company: '',
					role: 'Professional',
					agree: false,
				});
			} else {
				setErrors({ firstName: 'Registration failed. Please try again.' });
			}
		} catch (error: unknown) {
			console.error('Registration error:', error);
			setErrors({ firstName: 'An error occurred. Please try again.' });
		} finally {
			setIsLoading(false);
		}
	};

	return (
		<>
			{/* Registration Steps Section */}
			<section className="bg-white py-16 sm:py-20">
				<div className="mx-auto w-full max-w-6xl px-6 sm:px-10 lg:px-16">
					<div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
						<div>
							<p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
								Get Started
							</p>
							<h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
								Simple setup, powerful results.
							</h2>
							<p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
								Join thousands of users who are already experiencing the benefits. Registration takes
								less than 5 minutes.
							</p>
						</div>
					</div>

					<div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
						{registrationSteps.map((step) => (
							<article
								key={step.title}
								className="rounded-2xl border border-slate-200 bg-slate-50 p-6 transition-transform hover:-translate-y-1"
							>
								<div className="mb-4 text-4xl">{step.icon}</div>
								<h3 className="text-xl font-semibold tracking-tight text-slate-900">
									{step.title}
								</h3>
								<p className="mt-3 text-sm leading-6 text-slate-600">{step.description}</p>

								<ul className="mt-5 space-y-2 text-sm text-slate-700">
									{step.features.map((item) => (
										<li key={item} className="rounded-md border border-slate-200 bg-white px-3 py-2">
											✓ {item}
										</li>
									))}
								</ul>
							</article>
						))}
					</div>
				</div>
			</section>

			{/* Registration Form Section */}
			<section className="bg-gradient-to-br from-blue-50 to-indigo-100 py-16 sm:py-20">
				<div className="mx-auto w-full max-w-2xl px-6 sm:px-10 lg:px-16">
					<div className="rounded-2xl bg-white shadow-xl p-8">
						<h2 className="text-2xl font-bold text-gray-800 mb-2">Create Your Account</h2>
						<p className="text-gray-600 mb-6">
							Fill in your details below to get started. All fields are required.
						</p>

						{successMessage && (
							<div className="mb-6 p-4 bg-green-100 border border-green-400 text-green-700 rounded-lg">
								✓ {successMessage}
							</div>
						)}

						<form onSubmit={handleSubmit} className="space-y-4">
							{/* Name Fields Row */}
							<div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
								<div>
									<label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-1">
										First Name *
									</label>
									<input
										type="text"
										id="firstName"
										name="firstName"
										value={formData.firstName}
										onChange={handleChange}
										className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
											errors.firstName ? 'border-red-500' : 'border-gray-300'
										}`}
										placeholder="John"
									/>
									{errors.firstName && (
										<p className="text-red-500 text-sm mt-1">{errors.firstName}</p>
									)}
								</div>

								<div>
									<label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-1">
										Last Name *
									</label>
									<input
										type="text"
										id="lastName"
										name="lastName"
										value={formData.lastName}
										onChange={handleChange}
										className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
											errors.lastName ? 'border-red-500' : 'border-gray-300'
										}`}
										placeholder="Doe"
									/>
									{errors.lastName && (
										<p className="text-red-500 text-sm mt-1">{errors.lastName}</p>
									)}
								</div>
							</div>

							{/* Email */}
							<div>
								<label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
									Email Address *
								</label>
								<input
									type="email"
									id="email"
									name="email"
									value={formData.email}
									onChange={handleChange}
									className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
										errors.email ? 'border-red-500' : 'border-gray-300'
									}`}
									placeholder="john@example.com"
								/>
								{errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
							</div>

							{/* Phone and Company Row */}
							<div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
								<div>
									<label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
										Phone Number *
									</label>
									<input
										type="tel"
										id="phone"
										name="phone"
										value={formData.phone}
										onChange={handleChange}
										className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
											errors.phone ? 'border-red-500' : 'border-gray-300'
										}`}
										placeholder="+1 (555) 123-4567"
									/>
									{errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
								</div>

								<div>
									<label htmlFor="company" className="block text-sm font-medium text-gray-700 mb-1">
										Company Name *
									</label>
									<input
										type="text"
										id="company"
										name="company"
										value={formData.company}
										onChange={handleChange}
										className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
											errors.company ? 'border-red-500' : 'border-gray-300'
										}`}
										placeholder="Your Company"
									/>
									{errors.company && (
										<p className="text-red-500 text-sm mt-1">{errors.company}</p>
									)}
								</div>
							</div>

							{/* Role Selection */}
							<div>
								<label htmlFor="role" className="block text-sm font-medium text-gray-700 mb-1">
									Role
								</label>
								<select
									id="role"
									name="role"
									value={formData.role}
									onChange={handleChange}
									className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
								>
									<option value="Professional">Professional</option>
									<option value="Manager">Manager</option>
									<option value="Executive">Executive</option>
									<option value="Other">Other</option>
								</select>
							</div>

							{/* Password Fields Row */}
							<div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
								<div>
									<label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
										Password *
									</label>
									<input
										type="password"
										id="password"
										name="password"
										value={formData.password}
										onChange={handleChange}
										className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
											errors.password ? 'border-red-500' : 'border-gray-300'
										}`}
										placeholder="••••••••"
									/>
									{errors.password && (
										<p className="text-red-500 text-sm mt-1">{errors.password}</p>
									)}
								</div>

								<div>
									<label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-1">
										Confirm Password *
									</label>
									<input
										type="password"
										id="confirmPassword"
										name="confirmPassword"
										value={formData.confirmPassword}
										onChange={handleChange}
										className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
											errors.confirmPassword ? 'border-red-500' : 'border-gray-300'
										}`}
										placeholder="••••••••"
									/>
									{errors.confirmPassword && (
										<p className="text-red-500 text-sm mt-1">{errors.confirmPassword}</p>
									)}
								</div>
							</div>

							{/* Terms Checkbox */}
							<div className="flex items-center mt-6">
								<input
									type="checkbox"
									id="agree"
									name="agree"
									checked={formData.agree}
									onChange={handleChange}
									className="w-4 h-4 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
								/>
								<label htmlFor="agree" className="ml-3 text-sm text-gray-700">
									I agree to the{' '}
									<a href="#" className="text-blue-600 hover:underline font-medium">
										Terms of Service
									</a>{' '}
									and{' '}
									<a href="#" className="text-blue-600 hover:underline font-medium">
										Privacy Policy
									</a>{' '}
									*
								</label>
							</div>
							{errors.agree && <p className="text-red-500 text-sm">{errors.agree}</p>}

							{/* Submit Button */}
							<button
								type="submit"
								disabled={isLoading}
								style={{
									width: '100%',
									backgroundColor: isLoading ? '#9ca3af' : '#2563eb',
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
								{isLoading ? 'Creating Account...' : 'Create Account'}
							</button>

							<p className="text-center text-sm text-gray-600 mt-4">
								Already have an account?{' '}
								<a href="/signin" className="text-blue-600 hover:underline font-medium">
									Sign In
								</a>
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
							You can now <a href="/signin" className="text-blue-600 hover:underline font-medium">Sign In</a> with your credentials
						</p>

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

export default GetStarted;