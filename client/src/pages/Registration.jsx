import React, { useState } from 'react';
import { User, Mail, Lock, Eye, EyeOff, ArrowRight } from 'lucide-react';

const RegistrationPage = () => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);

  const validate = () => {
    let newErrors = {};
    if (formData.username.length < 3) newErrors.username = "Name must be at least 3 characters";
    if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = "Please enter a valid email";
    if (formData.password.length < 6) newErrors.password = "Password must be at least 6 characters";
    if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = "Passwords do not match";
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      console.log("Form Submitted Successfully", formData);
      alert("Registration Successful!");
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 sm:p-8">
      <div className="bg-white w-full max-w-md rounded-2xl shadow-xl overflow-hidden transition-all duration-300 hover:shadow-2xl">
        
        {/* Header Section */}
        <div className="bg-indigo-600 p-8 text-center">
          <h2 className="text-3xl font-bold text-white tracking-tight">Create Account</h2>
          <p className="text-indigo-100 mt-2">Join our community today</p>
        </div>

        {/* Form Section */}
        <form onSubmit={handleSubmit} className="p-8 space-y-5">
          
          {/* Full Name */}
          <div className="relative">
            <label className="text-sm font-semibold text-gray-600 mb-1 block">Full Name</label>
            <div className="relative group">
              <User className="absolute left-3 top-3.5 text-gray-400 group-focus-within:text-indigo-500 transition-colors" size={18} />
              <input
                type="text"
                name="username"
                placeholder="John Doe"
                className={`w-full pl-10 pr-4 py-3 rounded-lg border outline-none transition-all ${errors.username ? 'border-red-500 bg-red-50' : 'border-gray-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200'}`}
                onChange={handleChange}
              />
            </div>
            {errors.username && <span className="text-red-500 text-xs mt-1">{errors.username}</span>}
          </div>

          {/* Email */}
          <div className="relative">
            <label className="text-sm font-semibold text-gray-600 mb-1 block">Email Address</label>
            <div className="relative group">
              <Mail className="absolute left-3 top-3.5 text-gray-400 group-focus-within:text-indigo-500 transition-colors" size={18} />
              <input
                type="email"
                name="email"
                placeholder="hello@example.com"
                className={`w-full pl-10 pr-4 py-3 rounded-lg border outline-none transition-all ${errors.email ? 'border-red-500 bg-red-50' : 'border-gray-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200'}`}
                onChange={handleChange}
              />
            </div>
            {errors.email && <span className="text-red-500 text-xs mt-1">{errors.email}</span>}
          </div>

          {/* Password */}
          <div className="relative">
            <label className="text-sm font-semibold text-gray-600 mb-1 block">Password</label>
            <div className="relative group">
              <Lock className="absolute left-3 top-3.5 text-gray-400 group-focus-within:text-indigo-500 transition-colors" size={18} />
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="••••••••"
                className={`w-full pl-10 pr-12 py-3 rounded-lg border outline-none transition-all ${errors.password ? 'border-red-500 bg-red-50' : 'border-gray-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200'}`}
                onChange={handleChange}
              />
              <button 
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3.5 text-gray-400 hover:text-indigo-500"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            {errors.password && <span className="text-red-500 text-xs mt-1">{errors.password}</span>}
          </div>

          {/* Confirm Password */}
          <div className="relative">
            <label className="text-sm font-semibold text-gray-600 mb-1 block">Confirm Password</label>
            <div className="relative group">
              <Lock className="absolute left-3 top-3.5 text-gray-400 group-focus-within:text-indigo-500 transition-colors" size={18} />
              <input
                type="password"
                name="confirmPassword"
                placeholder="••••••••"
                className={`w-full pl-10 pr-4 py-3 rounded-lg border outline-none transition-all ${errors.confirmPassword ? 'border-red-500 bg-red-50' : 'border-gray-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200'}`}
                onChange={handleChange}
              />
            </div>
            {errors.confirmPassword && <span className="text-red-500 text-xs mt-1">{errors.confirmPassword}</span>}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3.5 rounded-xl shadow-lg hover:shadow-indigo-200 transition-all flex items-center justify-center gap-2 group active:scale-95"
          >
            Sign Up Now
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </button>

          <p className="text-center text-sm text-gray-500 mt-6">
            Already have an account? <span className="text-indigo-600 font-bold cursor-pointer hover:underline">Log In</span>
          </p>
        </form>
      </div>
    </div>
  );
};

export default RegistrationPage;