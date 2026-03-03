import React from 'react';
import Navbar from '../components/Navbar';
import LoginForm from '../components/LoginForm';

const LoginPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-800">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-center items-center min-h-[80vh]">
          <LoginForm />
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
