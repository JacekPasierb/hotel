"use client";

import React from "react";
import styles from "./AboutUs.module.css";

import SectionTitle from "../../../components/SectionTitle/SectionTitle";

import {motion} from "framer-motion";
import {Typewriter} from "react-simple-typewriter";
import AccordionGallery from "../../../components/AccordionGallery/AccordionGallery";

const AboutUs = () => {
  return (
    <div className={`${"section container"} ${styles.aboutWrapper}`}>
      <motion.div
        className={styles.textContent}
        initial={{opacity: 0, x: -50}}
        whileInView={{opacity: 1, x: 0}}
        transition={{duration: 0.6, ease: "easeOut"}}
        viewport={{once: true, amount: 0.3}}
      >
        <SectionTitle>About Us</SectionTitle>
        <div className={styles.description}>
          <Typewriter
            words={[
              "Welcome to our luxurious hotel, where comfort and elegance come together to provide an unparalleled stay. Discover refined accommodations and exceptional service designed to make your experience truly memorable.",
            ]}
            loop={1}
            cursor
            cursorStyle="|"
            typeSpeed={30}
            deleteSpeed={50}
            delaySpeed={1000}
          />
        </div>
      </motion.div>

      {/* <motion.div
        initial={{opacity: 0, x: 100}}
        whileInView={{opacity: 1, x: 0}}
        whileHover={{scale: 1.02, filter: "brightness(1.1)"}}
        transition={{duration: 0.8, ease: "easeOut"}}
        viewport={{once: true, amount: 0.3}}
        className={styles.imageWrapper}
      >
        <Image
          src="/images/aboutPhotos.png"
          alt="Hotel room"
          width={600}
          height={400}
          className={styles.image}
        />
      </motion.div> */}
      <div className={styles.imageWrapper}>
        <AccordionGallery />
      </div>
    </div>
  );
};

export default AboutUs;
