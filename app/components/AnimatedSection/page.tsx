"use client"

import React, {useRef} from  "react"
import {motion, useInView} from "framer-motion"

interface AnimatedSectionProps{
    children: React.ReactNode;
    delay?:number;
    yOffset?:number;
}

const AnimatedSection: React.FC<AnimatedSectionProps> =({
    children,
    delay=0,
    yOffset=50,
}) => {

   const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
    return(
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: yOffset }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease: "easeOut", delay }}
    >
      {children}
    </motion.div>
    );
};

export default AnimatedSection;
