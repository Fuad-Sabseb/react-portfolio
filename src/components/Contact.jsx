export default function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="main-txt">
        <h2>
          Contact <span>Me</span>
        </h2>
      </div>

      <div className="contact-container">
        <form
          action="mailto:fuadsabseb2@gmail.com"
          method="post"
          encType="text/plain"
        >
          <div className="info">
            <input
              type="text"
              name="firstName"
              placeholder="First Name"
              required
            />
            <input
              type="text"
              name="lastName"
              placeholder="Last Name"
              required
            />
          </div>

          <div className="info">
            <input
              type="email"
              name="email"
              placeholder="Email"
              required
            />
          </div>

          <textarea
            name="message"
            placeholder="Message"
            required
          ></textarea>

          <button type="submit">Send Message</button>
        </form>
      </div>
    </section>
  );
}