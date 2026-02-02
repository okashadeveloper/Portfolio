const Contact = () => {
  return (
    <section className="contact">
      <div className="contact-container">

        <h2 className="section-title">Contact Me</h2>

        <p className="contact-text">
          Have a project in mind or want to work together?  
          Feel free to reach out.
        </p>

        <form className="contact-form">

          <div className="form-group">
            <input type="text" placeholder="Your Name" />
          </div>

          <div className="form-group">
            <input type="email" placeholder="Your Email" />
          </div>

          <div className="form-group">
            <textarea placeholder="Your Message"></textarea>
          </div>

          <button type="submit" className="contact-btn">
            Send Message
          </button>

        </form>

      </div>
    </section>
  );
};

export default Contact;
