import React, { useState } from 'react';
import styles from './Card.module.css';

const Card = ({ title, imageSrc, description, buttonText }) => {
  const [inverted, setInverted] = useState(false);

  const toggleColors = () => {
    setInverted(!inverted);
  };

  
  const cardClass = inverted ? `${styles.card} ${styles.inverted}` : styles.card;

  return (
    <div className={cardClass}>
      <h2 className={styles.title}>{title}</h2>
      <img src={imageSrc} alt={title} className={styles.image} />
      <p className={styles.description}>{description}</p>
      <button onClick={toggleColors} className={styles.button}>
        {buttonText}
      </button>
    </div>
  );
}

export default Card;