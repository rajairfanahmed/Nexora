export const transition = {
  type: "spring",
  stiffness: 300,
  damping: 30,
}

export const fadeIn = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.4, ease: "easeOut" } },
  exit: { opacity: 0, transition: { duration: 0.2, ease: "easeIn" } },
}

export const slideUp = {
  initial: { y: 20, opacity: 0 },
  animate: { y: 0, opacity: 1, transition },
  exit: { y: 20, opacity: 0, transition: { duration: 0.2 } },
}

export const slideDown = {
  initial: { y: -20, opacity: 0 },
  animate: { y: 0, opacity: 1, transition },
  exit: { y: -20, opacity: 0, transition: { duration: 0.2 } },
}

export const scaleIn = {
  initial: { scale: 0.95, opacity: 0 },
  animate: { scale: 1, opacity: 1, transition },
  exit: { scale: 0.95, opacity: 0, transition: { duration: 0.2 } },
}

export const staggerContainer = (staggerChildren = 0.1) => ({
  animate: {
    transition: {
      staggerChildren,
    },
  },
})

export const hoverScale = {
  whileHover: { scale: 1.02, transition: { duration: 0.2 } },
  whileTap: { scale: 0.98, transition: { duration: 0.1 } },
}
