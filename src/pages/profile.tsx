import { useOutletContext } from 'react-router-dom';
import type { User } from '../types/auth';
import { ProfileView } from '../sections/profile/view/profile-view';

export function ProfilePage() {
  const user = useOutletContext<User>();
  return <ProfileView user={user} />;
}
