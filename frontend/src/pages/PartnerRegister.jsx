import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Loader2, Lock, Mail, MapPin, Phone, Store } from 'lucide-react';
import axios from 'axios';
import toast from 'react-hot-toast';
import ThemeToggle from '../components/ThemeToggle';

const PartnerRegister = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);

  const handleRegister = async (event) => {
    event.preventDefault();
    setIsLoading(true);

    const partnerData = Object.fromEntries(new FormData(event.target));

    try {
      const response = await axios.post(
        `${import.meta.env.VITE_BASE_URL}/api/auth/food-partner/register`,
        partnerData
      );
      localStorage.setItem('token', response.data.token);
      toast.success('Partner account created!');
      navigate('/create-food');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Registration failed');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-50 dark:bg-dark-bg px-4 py-10">
      <div className="absolute right-5 top-5">
        <ThemeToggle />
      </div>

      <section className="mx-auto w-full max-w-md rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-dark-card sm:p-8">
        <div className="mb-8 text-center">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Partner registration</h1>
          <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
            Create your restaurant account.
          </p>
        </div>

        <form className="space-y-5" onSubmit={handleRegister}>
          <Field label="Restaurant name" name="fullname" placeholder="Restaurant name" icon={<Store />} />
          <Field label="Business email" name="email" type="email" placeholder="contact@restaurant.com" icon={<Mail />} />
          <Field label="Address" name="address" placeholder="Restaurant address" icon={<MapPin />} />
          <Field label="Phone" name="phone" type="tel" placeholder="Phone number" icon={<Phone />} />
          <Field label="Password" name="password" type="password" placeholder="Create a password" icon={<Lock />} />

          <button
            type="submit"
            disabled={isLoading}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-4 py-3 font-semibold text-white hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isLoading ? <Loader2 className="h-5 w-5 animate-spin" /> : <ArrowRight className="h-5 w-5" />}
            {isLoading ? 'Creating account...' : 'Create partner account'}
          </button>
        </form>

        <div className="mt-6 space-y-3 text-center text-sm">
          <p className="text-gray-600 dark:text-gray-400">
            Already registered?{' '}
            <Link to="/partner/login" className="font-semibold text-primary hover:underline">
              Sign in
            </Link>
          </p>
          <Link to="/user/register" className="block font-medium text-gray-700 hover:underline dark:text-gray-300">
            Register as a user
          </Link>
        </div>
      </section>
    </main>
  );
};

const Field = ({ label, name, type = 'text', placeholder, icon }) => (
  <label className="block">
    <span className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300">
      {label}
    </span>
    <span className="relative block">
      <span className="absolute left-3 top-3 text-gray-400 [&>svg]:h-5 [&>svg]:w-5">
        {icon}
      </span>
      <input
        type={type}
        name={name}
        required
        autoComplete={type === 'password' ? 'new-password' : name}
        placeholder={placeholder}
        className="w-full rounded-lg border border-gray-300 bg-white py-2.5 pl-10 pr-3 text-gray-900 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 dark:border-gray-700 dark:bg-dark-input dark:text-white"
      />
    </span>
  </label>
);

export default PartnerRegister;
