import { useEffect, useRef } from "react";
import "./Testimonials.css";
import recommendations from "../../data/testimonials.js";
import { gsap, prefersStill } from "../../utils/motion";

const Testimonials = () => {
  const deckRef = useRef(null);
  const controls = useRef({ next: () => {}, previous: () => {} });

  useEffect(() => {
    const deck = deckRef.current;
    const speed = prefersStill() ? 0 : 1;
    let order = [...deck.children]; // front card first
    let drag = null;
    let busy = false;

    const layOut = (duration = 0.8 * speed) => {
      const spread = window.innerWidth < 700 ? 5 : 20;
      order.forEach((card, i) => {
        const depth = Math.min(i, 3);
        card.style.zIndex = order.length - i;
        gsap.to(card, {
          x: depth * spread,
          y: depth * -8,
          rotation: [-1.5, 1.5, 4, 6][depth],
          scale: 1 - depth * 0.03,
          duration,
          ease: "expo.out",
          overwrite: true,
        });
      });
    };

    const throwTo = (side) => {
      if (busy) return;
      busy = true;
      gsap.to(order[0], {
        x: side * Math.min(window.innerWidth, deck.clientWidth * 1.1),
        rotation: side * 18,
        duration: 0.38 * speed,
        ease: "power2.out",
        overwrite: true,
        onComplete: () => {
          order = [...order.slice(1), order[0]];
          layOut();
          busy = false;
        },
      });
    };

    controls.current = {
      next: () => throwTo(-1),
      previous: () => {
        if (busy) return;
        order = [order.at(-1), ...order.slice(0, -1)];
        layOut();
      },
    };

    const onDown = (event) => {
      if (busy || event.target.closest(".quote") !== order[0]) return;
      deck.setPointerCapture(event.pointerId);
      drag = { startX: event.clientX, startTime: event.timeStamp, dx: 0 };
    };
    const onMove = (event) => {
      if (!drag) return;
      drag.dx = event.clientX - drag.startX;
      gsap.set(order[0], { x: drag.dx, rotation: -1.5 + drag.dx * 0.03 });
    };
    const onUp = (event) => {
      if (!drag) return;
      const { dx, startTime } = drag;
      const velocity = Math.abs(dx) / (event.timeStamp - startTime + 1);
      drag = null;
      const thrown = Math.abs(dx) > 90 || (velocity > 0.5 && Math.abs(dx) > 25);
      if (thrown) throwTo(Math.sign(dx));
      else layOut();
    };
    const onCancel = () => {
      drag = null;
      layOut();
    };
    const onResize = () => layOut(0);

    layOut(0);
    deck.addEventListener("pointerdown", onDown);
    deck.addEventListener("pointermove", onMove);
    deck.addEventListener("pointerup", onUp);
    deck.addEventListener("pointercancel", onCancel);
    window.addEventListener("resize", onResize);

    return () => {
      gsap.killTweensOf(deck.children);
      deck.removeEventListener("pointerdown", onDown);
      deck.removeEventListener("pointermove", onMove);
      deck.removeEventListener("pointerup", onUp);
      deck.removeEventListener("pointercancel", onCancel);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <section className="testimonials">
      <div className="testimonials__intro">
        <h3>Testimonials</h3>
        <p>Swipe the card, or use the buttons.</p>
        <div className="testimonials__buttons">
          <button type="button" onClick={() => controls.current.previous()}>
            Previous
          </button>
          <button type="button" onClick={() => controls.current.next()}>
            Next
          </button>
        </div>
      </div>

      <div className="testimonials__deck" ref={deckRef} data-cursor="hand">
        {recommendations.map((testimonial) => (
          <figure className="quote" key={testimonial.name}>
            <blockquote>
              <p>{testimonial.feedback}</p>
            </blockquote>
            <figcaption>
              <img src={testimonial.avatarPhoto} alt="" draggable="false" />
              <div>
                <p>{testimonial.name}</p>
                <p>{testimonial.profession}</p>
              </div>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
