"use client";
import {motion} from "framer-motion";
import React from "react";
import styles from "./Contact.module.css";
import Image from "next/image";

const Contact = () => {
  return (
    <section className={styles.mapSection}>
      <div className={styles.mapWrapper}>
        <Image
          src="/images/mapa.png" // podmień na swój obrazek mapy
          alt="Hotel location map"
          layout="fill"
          objectFit="cover"
          quality={90}
        />
        <motion.div
          className={styles.pin}
          initial={{y: 100, opacity: 0}}
          animate={{y: 0, opacity: 1}}
          transition={{type: "spring", stiffness: 100, damping: 10}}
        >
          📍
        </motion.div>
      </div>

      <div className={styles.info}>
        <h2>We&apos;re Here</h2>
        <p>123 Sunny Street, Paradise Bay</p>
        <p>Only 2 minutes from the beach and 15 minutes from the airport.</p>
      </div>
    </section>
  );
};

export default Contact;
