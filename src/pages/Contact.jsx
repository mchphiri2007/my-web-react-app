import Button from '../components/Button';

function Contact() {
  return (
    <section style={{ backgroundImage: "url('/contact-bg.png')" }}>
      <h2>Contact Me</h2>
      <p><strong>Name:</strong> MichaelPhiri</p>
      <p><strong>Email:</strong> <a href="mailto:mchphiri2007@gmail.com">mchphiri2007@gmail.com</a></p>
      <p><strong>GitHub:</strong> <a href="https://github.com/mchphiri2007" target="_blank" rel="noopener noreferrer">github.com/mchphiri2007</a></p>
      <p><strong>LinkedIn:</strong> <a href="https://www.linkedin.com/in/michaelphiri" target="_blank" rel="noopener noreferrer">linkedin.com/in/michaelphiri</a></p>

      <Button onClick={() => window.location.href='mailto:mchphiri2007@gmail.com'}>
        Email Me
      </Button>
    </section>
  );
}

export default Contact;
