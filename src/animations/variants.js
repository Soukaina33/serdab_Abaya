import { Variants } from 'framer-motion';

// حركات fade للدخول
export const fadeIn = (direction = 'up', delay = 0, duration = 0.5) => {
  return {
    hidden: {
      y: direction === 'up' ? 40 : direction === 'down' ? -40 : 0,
      x: direction === 'left' ? 40 : direction === 'right' ? -40 : 0,
      opacity: 0,
    },
    show: {
      y: 0,
      x: 0,
      opacity: 1,
      transition: {
        type: 'tween',
        duration: duration,
        delay: delay,
        ease: [0.25, 0.1, 0.25, 1],
      },
    },
  };
};

// حركات zoom للصور
export const zoomIn = (delay = 0, duration = 0.5) => {
  return {
    hidden: {
      scale: 0.8,
      opacity: 0,
    },
    show: {
      scale: 1,
      opacity: 1,
      transition: {
        type: 'tween',
        duration: duration,
        delay: delay,
        ease: [0.25, 0.1, 0.25, 1],
      },
    },
  };
};

// حركات من اليسار لليمين
export const slideInLeft = (delay = 0, duration = 0.5) => {
  return {
    hidden: {
      x: -100,
      opacity: 0,
    },
    show: {
      x: 0,
      opacity: 1,
      transition: {
        type: 'tween',
        duration: duration,
        delay: delay,
        ease: [0.25, 0.1, 0.25, 1],
      },
    },
  };
};

// حركات من اليمين لليسار
export const slideInRight = (delay = 0, duration = 0.5) => {
  return {
    hidden: {
      x: 100,
      opacity: 0,
    },
    show: {
      x: 0,
      opacity: 1,
      transition: {
        type: 'tween',
        duration: duration,
        delay: delay,
        ease: [0.25, 0.1, 0.25, 1],
      },
    },
  };
};

// حركات للقوائم (stagger children)
export const staggerContainer = (staggerChildren = 0.1, delayChildren = 0) => {
  return {
    hidden: {},
    show: {
      transition: {
        staggerChildren: staggerChildren,
        delayChildren: delayChildren,
      },
    },
  };
};

// حركات للأطفال في القوائم
export const staggerItem = (delay = 0) => {
  return {
    hidden: {
      y: 30,
      opacity: 0,
    },
    show: {
      y: 0,
      opacity: 1,
      transition: {
        type: 'tween',
        duration: 0.4,
        delay: delay,
      },
    },
  };
};

// حركات للكروت (بطاقات المنتجات)
export const cardVariants = (delay = 0) => {
  return {
    hidden: {
      y: 50,
      opacity: 0,
      scale: 0.95,
    },
    show: {
      y: 0,
      opacity: 1,
      scale: 1,
      transition: {
        type: 'spring',
        duration: 0.6,
        delay: delay,
        bounce: 0.3,
      },
    },
    hover: {
      y: -10,
      transition: {
        type: 'spring',
        duration: 0.3,
      },
    },
  };
};

// حركات للنافبار الشفاف
export const navbarVariants = {
  hidden: {
    y: -100,
    opacity: 0,
  },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      type: 'spring',
      duration: 0.6,
      bounce: 0.2,
    },
  },
  scrolled: {
    backgroundColor: 'rgba(10, 10, 10, 0.95)',
    backdropFilter: 'blur(10px)',
    paddingTop: '0.75rem',
    paddingBottom: '0.75rem',
    transition: {
      duration: 0.3,
    },
  },
  top: {
    backgroundColor: 'transparent',
    backdropFilter: 'blur(0px)',
    paddingTop: '1.5rem',
    paddingBottom: '1.5rem',
    transition: {
      duration: 0.3,
    },
  },
};

// حركات للنص
export const textVariant = (delay = 0) => {
  return {
    hidden: {
      y: 20,
      opacity: 0,
    },
    show: {
      y: 0,
      opacity: 1,
      transition: {
        type: 'spring',
        duration: 0.8,
        delay: delay,
      },
    },
  };
};

// حركات للأزرار
export const buttonVariants = {
  idle: {
    scale: 1,
  },
  hover: {
    scale: 1.05,
    transition: {
      type: 'spring',
      duration: 0.3,
    },
  },
  tap: {
    scale: 0.95,
  },
};

// حركات للصور في المنتجات
export const imageHoverVariants = {
  idle: {
    scale: 1,
  },
  hover: {
    scale: 1.08,
    transition: {
      duration: 0.4,
      ease: 'easeOut',
    },
  },
};

// حركات للقوائم الجانبية (ميني مينو)
export const mobileMenuVariants = {
  hidden: {
    x: -300,
    opacity: 0,
  },
  visible: {
    x: 0,
    opacity: 1,
    transition: {
      type: 'spring',
      duration: 0.4,
      bounce: 0.2,
    },
  },
  exit: {
    x: -300,
    opacity: 0,
    transition: {
      duration: 0.3,
    },
  },
};

// حركات لظهور العناصر عند السكرول
export const scrollReveal = (delay = 0) => {
  return {
    hidden: {
      y: 60,
      opacity: 0,
    },
    show: {
      y: 0,
      opacity: 1,
      transition: {
        type: 'spring',
        duration: 0.8,
        delay: delay,
        bounce: 0.2,
      },
    },
  };
};

// حركات للـ Modal
export const modalVariants = {
  hidden: {
    opacity: 0,
    scale: 0.9,
    y: 50,
  },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      type: 'spring',
      duration: 0.4,
      bounce: 0.3,
    },
  },
  exit: {
    opacity: 0,
    scale: 0.9,
    y: 50,
    transition: {
      duration: 0.2,
    },
  },
};

// حركات للـ Loading spinner
export const spinnerVariants = {
  animate: {
    rotate: 360,
    transition: {
      duration: 1,
      repeat: Infinity,
      ease: 'linear',
    },
  },
};

// حركات للسلة الجانبية
export const cartSidebarVariants = {
  hidden: {
    x: '100%',
  },
  visible: {
    x: 0,
    transition: {
      type: 'spring',
      duration: 0.4,
      bounce: 0.2,
    },
  },
  exit: {
    x: '100%',
    transition: {
      duration: 0.3,
    },
  },
};

// حركات للهيدر القابل للطي
export const collapsibleVariants = {
  open: {
    height: 'auto',
    opacity: 1,
    transition: {
      duration: 0.3,
      ease: 'easeInOut',
    },
  },
  closed: {
    height: 0,
    opacity: 0,
    transition: {
      duration: 0.3,
      ease: 'easeInOut',
    },
  },
};

// حركات للشعار
export const logoVariants = {
  idle: {
    scale: 1,
  },
  hover: {
    scale: 1.05,
    transition: {
      type: 'spring',
      duration: 0.3,
    },
  },
  tap: {
    scale: 0.95,
  },
};

// حركات للعناوين الكبيرة
export const heroTitleVariants = {
  hidden: {
    y: 80,
    opacity: 0,
  },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.8,
      ease: [0.25, 0.1, 0.25, 1],
    },
  },
};

// حركات للشريط الجانبي
export const sidebarVariants = {
  hidden: {
    x: -280,
    opacity: 0,
  },
  visible: {
    x: 0,
    opacity: 1,
    transition: {
      type: 'spring',
      duration: 0.4,
      bounce: 0.2,
    },
  },
};

// حركات للفلتر
export const filterVariants = {
  hidden: {
    height: 0,
    opacity: 0,
  },
  visible: {
    height: 'auto',
    opacity: 1,
    transition: {
      duration: 0.3,
      ease: 'easeInOut',
    },
  },
};

// حركات لظهور الإشعارات
export const notificationVariants = {
  hidden: {
    x: 100,
    opacity: 0,
    scale: 0.8,
  },
  visible: {
    x: 0,
    opacity: 1,
    scale: 1,
    transition: {
      type: 'spring',
      duration: 0.4,
      bounce: 0.3,
    },
  },
  exit: {
    x: 100,
    opacity: 0,
    scale: 0.8,
    transition: {
      duration: 0.2,
    },
  },
};

// حركات للـ Page Transition
export const pageTransition = {
  initial: {
    opacity: 0,
    y: 20,
  },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.25, 0.1, 0.25, 1],
    },
  },
  exit: {
    opacity: 0,
    y: -20,
    transition: {
      duration: 0.3,
    },
  },
};

// حركات خاصة بالصفحة الرئيسية
export const homePageVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

// حركات خاصة بالقسم
export const sectionVariants = {
  hidden: { opacity: 0, y: 50 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: 'easeOut',
    },
  },
};