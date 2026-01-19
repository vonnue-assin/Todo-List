import Image from 'next/image';

import AnyTimeImages from '../../assets/images/clock.png';

import './styles.css';

export function AnyTime() {
  return (
    <div className="anytime-card">
      <Image
        src={AnyTimeImages}
        alt="upcoming-Images"
        width={45}
        height={45}
      ></Image>
      <h3 className="anytime-text">Any time</h3>
    </div>
  );
}
