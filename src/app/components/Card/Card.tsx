'use client';

import Image from "next/image";
import React from "react";
import { motion, Variants } from "framer-motion";
import styles from "./Card.module.css";

interface CardProps {
  card: {
    image: string;
    title: string;
  };
  animationVariant: Variants;
}

const Card = ({ card, animationVariant }: CardProps) => {
  return (
    <motion.div
      className={styles.card}
      variants={animationVariant}
      initial="hidden"
      whileInView="visible"
      whileHover={{ scale: 1.1, rotate: 1 }}

      viewport={{ once: true, amount: 0.2 }}
    >
      <Image
        src={card.image}
        alt={card.title}
        width={300}
        height={200}
        className={styles.image}
      />
      <h3 className={styles.title}>{card.title}</h3>
    </motion.div>
  );
};

export default Card;
