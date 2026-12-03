import { ImageStack } from "@/components/landing/showcase-images";
import { Compare } from "@/components/ui/compare";

export default function CompareDemo() {
  return (
    <div className="h-[60vh] w-full">
      <Compare
        label="Compare before and after"
        first={<ImageStack group="landing" side="before" />}
        second={<ImageStack group="landing" side="after" />}
        autoplay
        sparkles
      />
    </div>
  );
}
