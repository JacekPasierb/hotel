'use client';
import React, { useState } from 'react';
import styles from './AccordionGallery.module.css';

const images = [
  { src: '/images/frontHotel.png', alt: 'Front view' },
  { src: '/images/restaurants.png', alt: 'Garden' },
  { src: '/images/poolside.png', alt: 'Poolside' },
];

const AccordionGallery = () => {
  const [activeIndex, setActiveIndex] = useState(0); // domyślnie 1. zdjęcie

  return (
    <div className={styles.accordion}>
      {images.map((img, index) => (
        <div
          key={index}
          className={`${styles.panel} ${index === activeIndex ? styles.active : ''}`}
          style={{ backgroundImage: `url(${img.src})` }}
          onClick={() => setActiveIndex(index)}
        >
          <div className={styles.caption}>{img.alt}</div>
        </div>
      ))}
    </div>
  );
};

export default AccordionGallery;
