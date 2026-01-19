import Image from 'next/image';

import UpcomingImages from '../../assets/images/upcoming.png';

import './styles.css';

export function Upcoming() {
  return (
    <div className="upcoming-card">
      <Image
        src={UpcomingImages}
        alt="upcoming-Images"
        width={45}
        height={45}
      ></Image>
      <h3 className='upcoming-text'>Upcoming</h3>
    </div>
  );
}
