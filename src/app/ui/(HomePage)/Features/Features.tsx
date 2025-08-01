import React from "react";
import styles from "./Features.module.css";
import SectionTitle from "../../../components/SectionTitle/SectionTitle";
import Card from "../../../components/Card/Card";

export const cardsData = [
  {
    title: "ROOMS",
    image: "/images/deluxe.png",
  },
  {
    title: "RESTAURANTS",
    image: "/images/restaurants.png",
  },
  {
    title: "CHILL",
    image: "/images/chill.png",
  },
];

const animationVariants = [
  {
    hidden: {opacity: 0, x: -100},
    visible: {opacity: 1, x: 0, transition: {duration: 2}},
  },
  {
    hidden: {opacity: 0, y: 100},
    visible: {opacity: 1, y: 0, transition: {duration: 0.3}},
  },
  {
    hidden: {opacity: 0, x: 100},
    visible: {opacity: 1, x: 0, transition: {duration: 0.9}},
  },
];

const Features = () => {
  return (
    <div className={`${" sectionSecond"} `}>
      <div className={`${"section container"} ${styles.featuresWrapper}`}>
        <SectionTitle>WE OFFER YOU</SectionTitle>
        <div className={styles.cardsWrapper}>
          {cardsData.map((card, index) => (
            <Card
              key={index}
              card={card}
              animationVariant={animationVariants[index]}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Features;
