import { useEffect, useState } from 'react';
import PageHeader from '../components/PageHeader';
import { authService } from '../api/services';

const mockProfile = {
  fullName: 'Finance Manager',
  email: 'manager@company.com',
  role: 'manager',
  department: 'Finance',
};

export default function ProfilePage() {
  const [profile, setProfile] = useState(mockProfile);

  useEffect(() => {
    authService.profile()
      .then((response) => setProfile(response.data || mockProfile))
      .catch(() => {});
  }, []);

  return (
    <>
      <PageHeader title="My Profile" subtitle="Personal account overview and role information." />
      <div className="card detail-card">
        <p><strong>Full Name:</strong> {profile.fullName}</p>
        <p><strong>Email:</strong> {profile.email}</p>
        <p><strong>Role:</strong> {profile.role}</p>
        <p><strong>Department:</strong> {profile.department}</p>
      </div>
    </>
  );
}
