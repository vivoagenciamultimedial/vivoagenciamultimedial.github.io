import React from "react";
import { motion } from "framer-motion";
import { EASE_OUT_EXPO } from "../../lib/visualConstants.js";

const childVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE_OUT_EXPO } },
};

// Hace aparecer sus hijos en cascada cuando entran en pantalla.
// (El margin del viewport va en px porque es un rootMargin de IntersectionObserver.)
export default function RevealPair({ children }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false, amount: 0.7, margin: "0px 0px -80px 0px" }}
      variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.16 } } }}
    >
      {React.Children.map(children, (child) => <motion.div variants={childVariants}>{child}</motion.div>)}
    </motion.div>
  );
}
