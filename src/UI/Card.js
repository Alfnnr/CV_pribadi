import React from "react";
import styles from "./Card.module.css";

export default function Card({ title, description, image, link }) {
  return (
    <div className={styles.card}>
      {image && <img src={image} alt={title} className={styles.image} />}
      <div className={styles.content}>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.desc}>{description}</p>
        {link && (
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.link}
          >
            View Project →
          </a>
        )}
      </div>
    </div>
  );
}
