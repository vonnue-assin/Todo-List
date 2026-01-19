import Image from 'next/image';

import TrashImages from '../../assets/images/delete.png';

import './styles.css';

export function Trash() {
  return (
    <div className="anytime-card">
      <Image
        src={TrashImages}
        alt="upcoming-Images"
        width={45}
        height={45}
      ></Image>
      <h3 className="anytime-text">Trash</h3>
    </div>
  );
}
