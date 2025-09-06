
import React from 'react';
import { Link } from 'react-router-dom';

const NotFoundPage: React.FC = () => {
    return (
        <div className="flex items-center justify-center min-h-[60vh]">
            <div className="text-center">
                <h1 className="text-9xl font-black text-gray-700">404</h1>
                <p className="text-3xl font-bold text-white mt-4">Page Not Found</p>
                <p className="text-lg text-gray-300 mt-2">Sorry, the page you are looking for does not exist.</p>
                <Link to="/" className="mt-8 inline-block bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg text-lg transition-transform transform hover:scale-105">
                    Go to Homepage
                </Link>
            </div>
        </div>
    );
};

export default NotFoundPage;
