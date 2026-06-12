import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function UserPanel() {
  const { user } = useAuth();

  return (
    <div className="hidden lg:flex flex-col gap-3 w-full">
      <div className="bg-[#c9e2ff] rounded-md p-4 flex flex-col items-center text-center">
        <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mb-2">
          <svg className="w-6 h-6 text-brand-500" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
          </svg>
        </div>
        <p className="text-sm font-medium text-gray-800">Hi, {user ? user.name : 'user'}</p>
        <p className="text-xs text-gray-600 mb-3">let&apos;s get stated</p>
        <div className="flex gap-2 w-full">
          <Link to="/register" className="flex-1 bg-brand-600 text-white text-xs py-2 rounded text-center hover:bg-brand-700">Join now</Link>
          <Link to="/login" className="flex-1 border border-brand-600 text-brand-600 text-xs py-2 rounded text-center hover:bg-brand-50">Log in</Link>
        </div>
      </div>

      <div className="bg-[#fff3cd] rounded-md p-3 text-center">
        <p className="text-xs font-semibold text-gray-800">Get US $10 off</p>
        <p className="text-xs text-gray-600">with a new supplier</p>
      </div>

      <div className="bg-white border border-gray-200 rounded-md p-3 text-center">
        <p className="text-xs text-gray-600">Send quotes with</p>
        <p className="text-xs font-medium text-gray-800">supplier preferences</p>
      </div>
    </div>
  );
}
