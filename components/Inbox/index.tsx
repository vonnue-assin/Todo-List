import Image from 'next/image';

import InboxImage from '../../assets/images/inbox.png';

import './styles.css';

export function Inbox() {
  return (
    <div className="inbox-card">
      <Image src={InboxImage} alt="inbox-image" width={45} height={45} />
      <h3 className="inbox-title">Inbox</h3>
    </div>
  );
}
