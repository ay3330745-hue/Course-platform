import "./FloatingButtons.css";

function FloatingButtons() {
  return (
    <>
      <a
        href="https://wa.me/919876543210"
        className="whatsapp"
        target="_blank"
        rel="noreferrer"
      >
        💬
      </a>

      <a href="tel:+919876543210" className="call">
        📞
      </a>
    </>
  );
}

export default FloatingButtons;