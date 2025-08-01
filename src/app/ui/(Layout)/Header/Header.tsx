"use client";

import React from "react";
import styles from "./Header.module.css";
import {motion} from "framer-motion";

const Header = () => {
  return (
    <div className={`${styles.background}`}>
      <div className={`${"container"} ${styles.layout}`}>
        <motion.h1
          className={styles.heroTitle}
          initial={{opacity: 0, y: -50}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 1}}
        >
          Luxury Hotel
        </motion.h1>

        <p className={styles.heroSubtitle}>Experience world-class comfort</p>
      </div>
    </div>
  );
};

export default Header;
