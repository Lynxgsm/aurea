import { useEffect, useRef, useState } from "react";
import { useTheme } from "../../hooks/useTheme";
import { type Color, toHex, toRgba } from "../../lib/color";
import { m } from "../../paraglide/messages";
import { ColorField } from "./ColorField";
import { CompactPicker } from "./CompactPicker";
import { RandomButton } from "./RandomButton";
import { SLIDERS, Slider } from "./Slider";
import { ThemeButton } from "./ThemeButton";
import { Wheel } from "./Wheel";

export function Picker({ color, accent, onChange }: { color: Color; accent: Color; onChange: (color: Color) => void }) {
  const topButtons = useRef<HTMLDivElement>(null);
  const { isDark, toggle } = useTheme();
  const [scrolledPast, setScrolledPast] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setScrolledPast(entry!.intersectionRatio < 0.95), {
      threshold: 0.95,
    });
    observer.observe(topButtons.current!);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <section id="picker" aria-label={m.picker_label()} className="settle relative scroll-mt-6 lg:sticky lg:top-6">
        <div ref={topButtons} className="absolute inset-x-0 top-0 flex justify-between">
          <ThemeButton isDark={isDark} onToggle={toggle} className="z-1 size-14 p-3" />
          <RandomButton onChange={onChange} className="z-1 size-14 p-3" />
        </div>
        <Wheel color={color} accent={accent} onChange={onChange} />
        <div className="mt-5 grid grid-cols-[1fr_1.9fr] gap-3">
          <ColorField label={m.field_hex()} color={color} format={toHex} example="#7239B3" onChange={onChange} />
          <ColorField label="RGBA" color={color} format={toRgba} example="rgba(114, 57, 179, 1)" onChange={onChange} />
        </div>
        <div className="mt-5 grid gap-3.5">
          {SLIDERS.map((slider) => (
            <Slider key={slider.key} slider={slider} color={color} onChange={onChange} />
          ))}
        </div>
      </section>
      <CompactPicker hidden={!scrolledPast} color={color} onChange={onChange}>
        <ThemeButton isDark={isDark} onToggle={toggle} className="size-11 shrink-0 bg-transparent p-2" />
      </CompactPicker>
    </>
  );
}
