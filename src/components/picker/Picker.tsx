import { useEffect, useRef, useState } from "react";
import { type Color, toHex, toRgba } from "../../lib/color";
import { m } from "../../paraglide/messages";
import { ColorField } from "./ColorField";
import { CompactPicker } from "./CompactPicker";
import { RandomButton } from "./RandomButton";
import { SLIDERS, Slider } from "./Slider";
import { Wheel } from "./Wheel";

export function Picker({ color, accent, onChange }: { color: Color; accent: Color; onChange: (color: Color) => void }) {
  const section = useRef<HTMLElement>(null);
  const [scrolledPast, setScrolledPast] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setScrolledPast(!entry!.isIntersecting));
    observer.observe(section.current!);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <section
        ref={section}
        id="couleur"
        aria-label={m.picker_label()}
        className="settle relative scroll-mt-6 lg:sticky lg:top-6"
      >
        <RandomButton onChange={onChange} className="absolute top-0 right-0 z-1 size-14 p-3" />
        <Wheel color={color} accent={accent} onChange={onChange} />
        <div className="mt-5 grid grid-cols-[1fr_1.9fr] gap-3">
          <ColorField label={m.field_hex()} color={color} format={toHex} example="#7239B3" onChange={onChange} />
          <ColorField label="RGBA" color={color} format={toRgba} example="rgba(114, 57, 179, 1)" onChange={onChange} />
        </div>
        <div className="mt-5 grid gap-3.5 [--label:5rem]">
          {SLIDERS.map((slider) => (
            <Slider key={slider.key} slider={slider} color={color} onChange={onChange} />
          ))}
        </div>
      </section>
      <CompactPicker hidden={!scrolledPast} color={color} onChange={onChange} />
    </>
  );
}
