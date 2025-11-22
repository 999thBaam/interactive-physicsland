// Framer Motion animation variants for campus interactions

export const buildingVariants = {
    idle: {
        opacity: 0.7,
        scale: 1,
        filter: 'brightness(0.8)'
    },
    hover: {
        opacity: 1,
        scale: 1.05,
        filter: 'brightness(1.2)',
        transition: {
            duration: 0.3,
            ease: 'easeOut'
        }
    },
    active: {
        opacity: 1,
        scale: 1,
        filter: 'brightness(1.5)',
        transition: {
            duration: 0.5,
            ease: 'easeOut'
        }
    },
    completed: {
        opacity: 1,
        scale: 1,
        filter: 'brightness(1.3) drop-shadow(0 0 10px currentColor)',
        transition: {
            duration: 1,
            ease: 'easeOut'
        }
    }
};

export const panelVariants = {
    hidden: {
        x: '100%',
        opacity: 0
    },
    visible: {
        x: 0,
        opacity: 1,
        transition: {
            type: 'spring',
            stiffness: 300,
            damping: 30
        }
    },
    exit: {
        x: '100%',
        opacity: 0,
        transition: {
            duration: 0.3,
            ease: 'easeIn'
        }
    }
};

export const districtAnimations = {
    mechanics: {
        // Gear rotation animation
        gear: {
            rotate: 360,
            transition: {
                duration: 20,
                repeat: Infinity,
                ease: 'linear'
            }
        },
        // Piston movement
        piston: {
            y: [0, -10, 0],
            transition: {
                duration: 2,
                repeat: Infinity,
                ease: 'easeInOut'
            }
        }
    },
    waves: {
        // Wave ripple effect
        ripple: {
            y: [0, -5, 0],
            transition: {
                duration: 3,
                repeat: Infinity,
                ease: 'easeInOut'
            }
        },
        // Oscillation
        oscillate: {
            x: [-3, 3, -3],
            transition: {
                duration: 2,
                repeat: Infinity,
                ease: 'easeInOut'
            }
        }
    },
    electromagnetism: {
        // Circuit pulse
        pulse: {
            opacity: [0.5, 1, 0.5],
            scale: [1, 1.1, 1],
            transition: {
                duration: 2,
                repeat: Infinity,
                ease: 'easeInOut'
            }
        },
        // Current flow
        flow: {
            strokeDashoffset: [100, 0],
            transition: {
                duration: 2,
                repeat: Infinity,
                ease: 'linear'
            }
        }
    },
    optics: {
        // Light beam animation
        beam: {
            opacity: [0.3, 1, 0.3],
            transition: {
                duration: 1.5,
                repeat: Infinity,
                ease: 'easeInOut'
            }
        },
        // Lens refraction
        refract: {
            x: [-2, 2, -2],
            y: [-1, 1, -1],
            transition: {
                duration: 3,
                repeat: Infinity,
                ease: 'easeInOut'
            }
        }
    },
    modernPhysics: {
        // Particle trail
        particle: {
            x: [0, 100],
            y: [0, -50],
            opacity: [1, 0],
            transition: {
                duration: 2,
                repeat: Infinity,
                ease: 'easeOut'
            }
        },
        // Quantum fluctuation
        quantum: {
            scale: [1, 1.2, 0.9, 1],
            opacity: [0.7, 1, 0.7],
            transition: {
                duration: 4,
                repeat: Infinity,
                ease: 'easeInOut'
            }
        }
    }
};

export const labelVariants = {
    hidden: {
        opacity: 0,
        y: -10
    },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.3,
            ease: 'easeOut'
        }
    }
};

export const progressBarVariants = {
    initial: {
        width: 0
    },
    animate: (progress) => ({
        width: `${progress}%`,
        transition: {
            duration: 1,
            ease: 'easeOut'
        }
    })
};

export const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1
        }
    }
};

export const fadeInUp = {
    hidden: {
        opacity: 0,
        y: 20
    },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.5,
            ease: 'easeOut'
        }
    }
};
