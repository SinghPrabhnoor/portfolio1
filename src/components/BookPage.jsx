import { motion } from 'framer-motion';

export default function BookPage({ children, isLeft, isMobile, flipDirection, onNext, onPrev }) {
  // Easing values for smooth page turn feel
  const pageTransition = {
    type: 'spring',
    stiffness: 70,
    damping: 18,
    mass: 0.8
  };

  // Animations variants based on whether it is a left page or a right page
  const variants = {
    initial: (direction) => {
      if (direction > 0) {
        // Going forward: turning right to left
        return {
          rotateY: isLeft ? 120 : 0,
          opacity: isLeft ? 0.9 : 0.4,
          z: isLeft ? 10 : -10
        };
      } else {
        // Going backward: turning left to right
        return {
          rotateY: isLeft ? 0 : -120,
          opacity: isLeft ? 0.4 : 0.9,
          z: isLeft ? -10 : 10
        };
      }
    },
    active: {
      rotateY: 0,
      opacity: 1,
      z: 0,
      transition: {
        ...pageTransition,
        opacity: { duration: 0.15 }
      }
    },
    exit: (direction) => {
      if (direction > 0) {
        // Going forward: turning right to left
        return {
          rotateY: isLeft ? 0 : -120,
          opacity: isLeft ? 0.4 : 0.9,
          z: isLeft ? -10 : 10,
          transition: {
            ...pageTransition,
            opacity: { duration: 0.15 }
          }
        };
      } else {
        // Going backward: turning left to right
        return {
          rotateY: isLeft ? 120 : 0,
          opacity: isLeft ? 0.9 : 0.4,
          z: isLeft ? 10 : -10,
          transition: {
            ...pageTransition,
            opacity: { duration: 0.15 }
          }
        };
      }
    }
  };

  // Mobile variants (scale/fade slide instead of full 3D dual spread to fit smaller viewport)
  const mobileVariants = {
    initial: (direction) => ({
      x: direction > 0 ? '100%' : '-100%',
      opacity: 0,
      scale: 0.95
    }),
    active: {
      x: 0,
      opacity: 1,
      scale: 1,
      transition: {
        x: { type: 'spring', stiffness: 300, damping: 30 },
        opacity: { duration: 0.25 }
      }
    },
    exit: (direction) => ({
      x: direction > 0 ? '-100%' : '100%',
      opacity: 0,
      scale: 0.95,
      transition: {
        x: { type: 'spring', stiffness: 300, damping: 30 },
        opacity: { duration: 0.25 }
      }
    })
  };

  const showLeftFolds = isMobile || isLeft;
  const showRightFolds = isMobile || !isLeft;

  return (
    <motion.div
      custom={flipDirection}
      variants={isMobile ? mobileVariants : variants}
      initial="initial"
      animate="active"
      exit="exit"
      className={`h-full w-full absolute inset-0 ${
        isMobile ? '' : isLeft ? 'origin-right' : 'origin-left'
      } preserve-3d backface-hidden z-10`}
      style={{
        transformStyle: 'preserve-3d',
        backfaceVisibility: 'hidden',
      }}
    >
      <div 
        className={`h-full w-full rounded-lg relative overflow-hidden ${
          isMobile ? '' : isLeft ? 'shadow-page-left' : 'shadow-page-right'
        }`}
      >
        {children}

        {/* 1. LEFT CORNER PEEL FOLDS (Previous Page Navigation) */}
        {showLeftFolds && onPrev && (
          <>
            {/* Top-Left Corner */}
            <div 
              onClick={onPrev}
              className="absolute top-0 left-0 w-8 h-8 cursor-pointer overflow-hidden z-40 group/corner no-print"
              title="Previous Page"
            >
              <div className="absolute top-0 left-0 w-0 h-0 border-t-[16px] border-l-[16px] border-t-[var(--color-accent)] border-l-[var(--color-accent)] border-b-[16px] border-b-transparent border-r-[16px] border-r-transparent group-hover/corner:border-t-[24px] group-hover/corner:border-l-[24px] transition-all duration-300 opacity-25 group-hover/corner:opacity-70"></div>
              <div className="absolute top-0 left-0 w-0 h-0 border-b-[16px] border-r-[16px] border-b-[var(--bg-page-secondary)] border-r-[var(--bg-page-secondary)] border-t-[16px] border-t-transparent border-l-[16px] border-l-transparent group-hover/corner:border-b-[24px] group-hover/corner:border-r-[24px] transition-all duration-300 shadow-md"></div>
            </div>

            {/* Bottom-Left Corner */}
            <div 
              onClick={onPrev}
              className="absolute bottom-0 left-0 w-8 h-8 cursor-pointer overflow-hidden z-40 group/corner no-print"
              title="Previous Page"
            >
              <div className="absolute bottom-0 left-0 w-0 h-0 border-b-[16px] border-l-[16px] border-b-[var(--color-accent)] border-l-[var(--color-accent)] border-t-[16px] border-t-transparent border-r-[16px] border-r-transparent group-hover/corner:border-b-[24px] group-hover/corner:border-l-[24px] transition-all duration-300 opacity-25 group-hover/corner:opacity-70"></div>
              <div className="absolute bottom-0 left-0 w-0 h-0 border-t-[16px] border-r-[16px] border-t-[var(--bg-page-secondary)] border-r-[var(--bg-page-secondary)] border-b-[16px] border-b-transparent border-l-[16px] border-l-transparent group-hover/corner:border-t-[24px] group-hover/corner:border-r-[24px] transition-all duration-300 shadow-md"></div>
            </div>
          </>
        )}

        {/* 2. RIGHT CORNER PEEL FOLDS (Next Page Navigation) */}
        {showRightFolds && onNext && (
          <>
            {/* Top-Right Corner */}
            <div 
              onClick={onNext}
              className="absolute top-0 right-0 w-8 h-8 cursor-pointer overflow-hidden z-40 group/corner no-print"
              title="Next Page"
            >
              <div className="absolute top-0 right-0 w-0 h-0 border-t-[16px] border-r-[16px] border-t-[var(--color-accent)] border-r-[var(--color-accent)] border-b-[16px] border-b-transparent border-l-[16px] border-l-transparent group-hover/corner:border-t-[24px] group-hover/corner:border-r-[24px] transition-all duration-300 opacity-25 group-hover/corner:opacity-70"></div>
              <div className="absolute top-0 right-0 w-0 h-0 border-b-[16px] border-l-[16px] border-b-[var(--bg-page-secondary)] border-l-[var(--bg-page-secondary)] border-t-[16px] border-t-transparent border-r-[16px] border-r-transparent group-hover/corner:border-b-[24px] group-hover/corner:border-l-[24px] transition-all duration-300 shadow-md"></div>
            </div>

            {/* Bottom-Right Corner */}
            <div 
              onClick={onNext}
              className="absolute bottom-0 right-0 w-8 h-8 cursor-pointer overflow-hidden z-40 group/corner no-print"
              title="Next Page"
            >
              <div className="absolute bottom-0 right-0 w-0 h-0 border-b-[16px] border-r-[16px] border-b-[var(--color-accent)] border-r-[var(--color-accent)] border-t-[16px] border-t-transparent border-l-[16px] border-l-transparent group-hover/corner:border-b-[24px] group-hover/corner:border-r-[24px] transition-all duration-300 opacity-25 group-hover/corner:opacity-70"></div>
              <div className="absolute bottom-0 right-0 w-0 h-0 border-t-[16px] border-l-[16px] border-t-[var(--bg-page-secondary)] border-l-[var(--bg-page-secondary)] border-b-[16px] border-b-transparent border-r-[16px] border-r-transparent group-hover/corner:border-t-[24px] group-hover/corner:border-l-[24px] transition-all duration-300 shadow-md"></div>
            </div>
          </>
        )}
      </div>
    </motion.div>
  );
}
