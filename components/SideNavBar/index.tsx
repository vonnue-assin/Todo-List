'use client';

import { AnyTime } from '../AnyTime';
import { Inbox } from '../Inbox';
import ProfileDetails from '../Profile';
import { Today } from '../Today';
import { Trash } from '../Trash';
import { Upcoming } from '../Upcoming';

import './styles.css';

export default function SideNavBar() {
  return (
    <div className="sidebar">
      <ProfileDetails />
      <Inbox />
      <Today />
      <Upcoming />
      <AnyTime />
      <Trash />
    </div>
  );
}
