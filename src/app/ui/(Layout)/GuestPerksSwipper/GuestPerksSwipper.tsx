"use client";

import {Swiper, SwiperSlide} from "swiper/react";
import {Autoplay} from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import styles from "./GuestPerksSwipper.module.css";

const perks = [
  {
    icon: "🚗",
    title: "Free Parking",
    desc: "Safe and secure parking included.",
  },
  {
    icon: "📶",
    title: "Fast Wi-Fi",
    desc: "Reliable connection throughout the property.",
  },
  {
    icon: "🛏️",
    title: "Kids Stay Free",
    desc: "Children under 6 stay free with parents.",
  },
  {
    icon: "☕",
    title: "Coffee & Tea 24/7",
    desc: "Refreshments available at any time.",
  },
  {
    icon: "🧼",
    title: "Towels & Toiletries",
    desc: "We've got the essentials covered.",
  },
  {
    icon: "🕒",
    title: "Late Check-out",
    desc: "Flexible departure time on request.",
  },
];

const GuestPerksSwiper = () => {
  return (
    <section className={`${"section container"} ${styles.wrapper}`} >
      {/* <h2 className={styles.title}>For Our Guests</h2> */}
      <Swiper
        loop={true}
        modules={[Autoplay]}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        speed={1000}
        spaceBetween={20}
        breakpoints={{
          0: {slidesPerView: 1},
          640: {slidesPerView: 2},
          1024: {slidesPerView: 3},
        }}
        className={styles.swiper}
      >
        {perks.map((perk, idx) => (
          <SwiperSlide key={idx} className={styles.card}>
            <div className={styles.icon}>{perk.icon}</div>
            <h3>{perk.title}</h3>
            <p>{perk.desc}</p>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default GuestPerksSwiper;
