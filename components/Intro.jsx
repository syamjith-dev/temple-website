import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";

function Intro({ onComplete }) {
  const introRef = useRef(null);
  const omRef = useRef(null);
  const lineRef = useRef(null);
  const titleRef = useRef(null);
  const welcomeRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete,
      });

      tl.fromTo(
        omRef.current,
        {
          opacity: 0,
          scale: 0.5,
          y: 20,
        },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 1.2,
          ease: "power3.out",
        }
      )

        .fromTo(
          lineRef.current,
          {
            scaleX: 0,
            opacity: 0,
          },
          {
            scaleX: 1,
            opacity: 1,
            duration: 0.8,
            ease: "power2.out",
          },
          "-=0.5"
        )

        .fromTo(
          titleRef.current,
          {
            opacity: 0,
            y: 25,
          },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power3.out",
          },
          "-=0.3"
        )

        .fromTo(
          welcomeRef.current,
          {
            opacity: 0,
            y: 15,
            letterSpacing: "0.1em",
          },
          {
            opacity: 1,
            y: 0,
            letterSpacing: "0.35em",
            duration: 0.9,
            ease: "power2.out",
          },
          "-=0.5"
        )

        .to({}, { duration: 0.8 })

        .to(introRef.current, {
          opacity: 0,
          duration: 1.2,
          ease: "power2.inOut",
        });
    }, introRef);

    return () => ctx.revert();
  }, [onComplete]);

  return (
    <div
      ref={introRef}
      className="fixed inset-0 z-9999 flex items-center justify-center bg-[#100D0A]"
    >
      <div className="flex flex-col items-center text-center">

        <div
          ref={omRef}
          className="font-serif text-7xl font-light text-[#C99A4A] md:text-8xl"
        >
          ॐ
        </div>

        <div
          ref={lineRef}
          className="my-6 h-px w-20 origin-center bg-[#C99A4A]/70"
        />

        <h1
          ref={titleRef}
          className="font-display text-xl tracking-[0.12em] text-[#F5EBDD] md:text-3xl"
        >
          Sree Varhamoorthy Temple
        </h1>

        <p
          ref={welcomeRef}
          className="mt-4 font-display text-xs uppercase text-[#C99A4A] md:text-sm"
        >
          Welcome
        </p>

      </div>
    </div>
  );
}

export default Intro;