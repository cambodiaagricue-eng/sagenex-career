import { useCounterAnimation } from "@/hooks/use-counter-animation";

interface AnimatedStatProps {
  value: number | string;
  label: string;
}

const AnimatedStat = ({ value, label }: AnimatedStatProps) => {
  const numericValue = typeof value === "string" ? parseInt(value) || 0 : value;
  const isNumeric = typeof value === "number" || !isNaN(parseInt(value as string));
  const suffix = typeof value === "string" && value.includes("+") ? "+" : "";
  
  const { count, elementRef } = useCounterAnimation({
    end: numericValue,
    duration: 2000,
  });

  return (
    <div ref={elementRef}>
      <p className="text-2xl font-bold text-primary">
        {isNumeric ? `${count}${suffix}` : value}
      </p>
      <p className="text-xs text-muted-foreground mt-0.5">{label}</p>
    </div>
  );
};

export default AnimatedStat;
