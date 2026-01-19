import Image from 'next/image';

import ProfilePicture from '@/assets/images/michael-novotny.webp';

import './styles.css';
import Header from '../Header';

const defaultUser = {
  name: 'Michael Novotny',
  email: 'michael@novotny.com',
};

export default function ProfileDetails() {
  return (
    <aside className="aside">
      <Header />
      
      <div className="aside-image-card">
        <Image
          src={ProfilePicture}
          alt={defaultUser.name}
          width={60}
          height={60}
          className="rounded-full object-cover profile-image"
        />
        <div className="profile-card">
          <h3 className="user-name">{defaultUser.name}</h3>
          <h4 className="user-mail">{defaultUser.email}</h4>
        </div>
      </div>
    </aside>
  );
}
