import Image from 'next/image';

import TodayImage from '../../assets/images/star.png';

import './styles.css';

export function Today() {
  return (
    <div className="today-card">
      <Image src={TodayImage} alt="inbox-image" width={45} height={45} />
      <h3 className="today-text">Today</h3>
    </div>
  );
}
