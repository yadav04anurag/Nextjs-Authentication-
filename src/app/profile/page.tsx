'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import axios, { AxiosError } from 'axios';

interface UserData {
  _id: string;
  username: string;
  email: string;
  isVerified: boolean;
  isAdmin: boolean;
}

interface ApiResponse {
  user?: UserData;
  message?: string;
  error?: string;
}

export default function Profile() {
  const [userData, setUserData] = useState<UserData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>('');
  const router = useRouter();

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const response = await axios.get<ApiResponse>('/api/users/info');
        console.log(response);
        if (response.data.user) {
          setUserData(response.data.user);
        }
      } catch (err) {
        const error = err as AxiosError<ApiResponse>;
        setError(error.response?.data?.message || 'Failed to load profile');
        if (error.response?.status === 401) {
          router.push('/login');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, [router]);

  const handleLogout = async () => {
    try {
      await axios.post('/api/users/logout');
      router.push('/login');
    } catch (err) {
      console.error('Logout failed:', err);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Loading profile...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-red-500">{error}</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto bg-black p-6">
        <div className="flex justify-between  items-center mb-8">
          <h1 className="text-3xl font-bold">User Profile</h1>
          <button
            onClick={handleLogout}
            className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700"
          >
            Logout
          </button>
        </div>

        <div className="bg-black p-6 rounded-md shadow-md">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h2 className="text-xl font-semibold mb-4">Account Information</h2>
              
              <div className="mb-4">
                <p className="text-gray-600">Username:</p>
                <p className="font-medium">{userData?.username}</p>
              </div>
              
              <div className="mb-4">
                <p className="text-gray-600">Email:</p>
                <p className="font-medium">{userData?.email}</p>
              </div>
              
              <div className="mb-4">
                <p className="text-gray-600">Verification Status:</p>
                <p className={`font-medium ${userData?.isVerified ? 'text-green-600' : 'text-red-600'}`}>
                  {userData?.isVerified ? 'Verified' : 'Not Verified'}
                </p>
              </div>
              
              <div className="mb-4">
                <p className="text-gray-600">Role:</p>
                <p className="font-medium">{userData?.isAdmin ? 'Admin' : 'Standard User'}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}