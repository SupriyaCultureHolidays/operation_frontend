import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { authService } from '@api/services';

function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const loginMutation = useMutation({
    mutationFn: () => authService.login(username, password, rememberMe),
    onSuccess: (data) => {
      if (data && data.length > 0) {
        if (data[0] === 'success') {
          // Set authentication flag in localStorage
          localStorage.setItem('isAuthenticated', 'true');
          // Redirect to the URL provided by backend or default to dashboard
          const redirectUrl = data[1] || '/dashboard';
          window.location.href = redirectUrl;
        } else {
          setErrorMessage(data[0]);
        }
      }
    },
    onError: () => {
      setErrorMessage('Login failed. Please try again.');
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMessage('');
    if (!username || !password) return;
    loginMutation.mutate();
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSubmit(e);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <div className="w-full max-w-md px-6">
        <div className="bg-white rounded-2xl shadow-2xl p-6 border border-gray-100">
          {/* Logo */}
          <div className="flex justify-center mb-6">
            <img 
              src="/src/assets/images/applogo.png" 
              alt="App Logo" 
              className="h-16 w-auto object-contain"
            />
          </div>

          {/* Welcome Text */}
          <div className="text-center mb-6">
            <h4 className="text-xl font-bold text-gray-800 mb-1">Welcome Back! 👋</h4>
            <p className="text-gray-500 text-sm">Please sign in to your account to continue</p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit}>
            {/* Email/Username */}
            <div className="mb-4">
              <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                Email or Username
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                  <i className='bx bx-user text-xl'></i>
                </span>
                <input
                  type="text"
                  id="email"
                  className="w-full pl-11 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  placeholder="Enter your email or username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  autoFocus
                />
              </div>
            </div>

            {/* Password */}
            <div className="mb-4">
              <label htmlFor="password" className="block text-sm font-semibold text-gray-700 mb-2">
                Password
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                  <i className='bx bx-lock-alt text-xl'></i>
                </span>
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  className="w-full pl-11 pr-12 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onKeyPress={handleKeyPress}
                />
                <span
                  className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-gray-400 hover:text-gray-600 transition-colors"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  <i className={`bx ${showPassword ? 'bx-show' : 'bx-hide'} text-xl`}></i>
                </span>
              </div>
            </div>

            {/* Remember Me */}
            <div className="mb-5">
              <label className="flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  id="remember-me"
                  className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500 cursor-pointer"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                />
                <span className="ml-2 text-sm text-gray-600">Remember Me</span>
              </label>
            </div>

            {/* Submit Button */}
            <div className="mb-4">
              <button
                type="submit"
                id="btnBackLogin"
                className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-2.5 px-4 rounded-lg font-semibold hover:from-blue-700 hover:to-indigo-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-lg hover:shadow-xl"
                disabled={loginMutation.isPending}
              >
                {loginMutation.isPending ? (
                  <span className="flex items-center justify-center gap-2">
                    <i className='bx bx-loader-alt bx-spin text-xl'></i>
                    Please Wait...
                  </span>
                ) : (
                  <span className="flex items-center justify-center gap-2">
                    Sign In
                    <i className='bx bx-right-arrow-alt text-xl'></i>
                  </span>
                )}
              </button>
            </div>
          </form>

          {/* Error Message */}
          {errorMessage && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-3 flex items-center gap-2" id="loginmessage">
              <i className='bx bx-error-circle text-red-600 text-xl'></i>
              <p className="text-sm text-red-600">{errorMessage}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
