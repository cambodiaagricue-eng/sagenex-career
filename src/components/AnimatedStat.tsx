import { useCounterAnimation } from "@/hooks/use-counter-animation";
import { motion } from "framer-motion";

interface AnimatedStatProps {
  value: number | string;
  label: string;
  index?: number;
}

const AnimatedStat = ({ value, label, index = 0 }: AnimatedStatProps) => {
  const numericValue = typeof value === "string" ? parseInt(value) || 0 : value;
  const isNumeric = typeof value === "number" || !isNaN(parseInt(value as string));
  const suffix = typeof value === "string" && value.includes("+") ? "+" : "";
  
  const { count, elementRef } = useCounterAnimation({
    end: numericValue,
    duration: 2000,
  });

  return (
    <motion.div 
      ref={elementRef}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ 
        duration: 0.5, 
        delay: index * 0.1,
        ease: "easeOut"
      }}
    >
      <motion.p 
        className="text-lg md:text-2xl font-bold text-primary"
        initial={{ scale: 0.5 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ 
          duration: 0.5, 
          delay: index * 0.1 + 0.2,
          type: "spring",
          stiffness: 200
        }}
      >
        {isNumeric ? `${count}${suffix}` : value}
      </motion.p>
      <p className="text-[9px] md:text-xs text-muted-foreground mt-0.5 leading-tight">{label}</p>
    </motion.div>
  );
};

export default AnimatedStat;
