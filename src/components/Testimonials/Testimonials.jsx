import "./Testimonials.css";
import recommendations from "../../data/testimonials.js";

const Testimonials = () => {
  return (
    <section className="testimonials">
      <h3>Testimonials</h3>

      <div className="flex flex-col gap gap-48">
        {recommendations.map((testimonial, index) => (
          <>
            <div className="flex pt-16">
              <img src={testimonial.avatarPhoto} alt="avatar" />
              <div className="pl-16">
                <p>{testimonial.name}</p>
                <p>{testimonial.profession}</p>
              </div>
            </div>
            <p
              className={`pb-16 ${
                index !== recommendations.length - 1 ? "border-b-2" : ""
              }`}
            >
              {testimonial.feedback}
            </p>
          </>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
