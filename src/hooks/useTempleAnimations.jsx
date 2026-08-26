import { useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function useTempleAnimations(containerRef) {
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {

      // --------------------------------
      // Section reveal
      // --------------------------------

      gsap.utils.toArray("[data-section]").forEach((section) => {
        gsap.fromTo(
          section,
          {
            opacity: 0,
            y: 60,
          },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: section,
              start: "top 85%",
              once: true,
            },
          }
        );
      });


      // --------------------------------
      // Headings
      // --------------------------------

      gsap.utils.toArray("[data-heading]").forEach((heading) => {
        gsap.fromTo(
          heading,
          {
            opacity: 0,
            y: 45,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: {
              trigger: heading,
              start: "top 85%",
              once: true,
            },
          }
        );
      });


      // --------------------------------
      // Paragraphs
      // --------------------------------

      gsap.utils.toArray("[data-text]").forEach((text) => {
        gsap.fromTo(
          text,
          {
            opacity: 0,
            y: 25,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: {
              trigger: text,
              start: "top 88%",
              once: true,
            },
          }
        );
      });


      // --------------------------------
      // Images
      // --------------------------------

      gsap.utils.toArray("[data-image]").forEach((image) => {
        gsap.fromTo(
          image,
          {
            opacity: 0,
            scale: 1.08,
            y: 30,
          },
          {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 1.3,
            ease: "power3.out",
            scrollTrigger: {
              trigger: image,
              start: "top 85%",
              once: true,
            },
          }
        );
      });


      // --------------------------------
      // Cards
      // --------------------------------

      gsap.utils.toArray("[data-cards]").forEach((container) => {
        const cards = container.children;

        gsap.fromTo(
          cards,
          {
            opacity: 0,
            y: 40,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.12,
            ease: "power3.out",
            scrollTrigger: {
              trigger: container,
              start: "top 82%",
              once: true,
            },
          }
        );
      });


      // --------------------------------
      // Parallax images
      // --------------------------------

      gsap.utils.toArray("[data-parallax]").forEach((image) => {
        gsap.to(image, {
          yPercent: -10,
          ease: "none",
          scrollTrigger: {
            trigger: image,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        });
      });


      // --------------------------------
      // Decorative elements
      // --------------------------------

      gsap.utils.toArray("[data-line]").forEach((line) => {
        gsap.fromTo(
          line,
          {
            scaleX: 0,
            transformOrigin: "left center",
          },
          {
            scaleX: 1,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: line,
              start: "top 88%",
              once: true,
            },
          }
        );
      });


      // --------------------------------
      // Fade elements
      // --------------------------------

      gsap.utils.toArray("[data-fade]").forEach((element) => {
        gsap.fromTo(
          element,
          {
            opacity: 0,
          },
          {
            opacity: 1,
            duration: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: element,
              start: "top 90%",
              once: true,
            },
          }
        );
      });


      ScrollTrigger.refresh();

    }, containerRef);

    return () => ctx.revert();
  }, [containerRef]);
}

export default useTempleAnimations;