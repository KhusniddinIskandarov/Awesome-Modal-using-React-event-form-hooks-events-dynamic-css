import { useEffect } from "react";
import "./Modal.css";
import ReactDOM from "react-dom";

function Modal({ children, closeModal, isModal }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") closeModal();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [closeModal]);

  return ReactDOM.createPortal(
    <div className="modal-backdrop" onClick={closeModal}>
      <div
        className="modal"
        onClick={(e) => e.stopPropagation()}
        style={{
          border: isModal ? "1px solid #e2e8f0" : "2px solid #ef4444",
          textAlign: "left",
        }}
      >
        {children}
        <button
          type="button"
          className={isModal ? "modal-btn" : ""}
          onClick={closeModal}
          style={{
            width: "100%",
            backgroundColor: "transparent",
            color: "#64748b",
            border: "1px solid #cbd5e1",
            boxShadow: "none",
            marginTop: "12px",
          }}
        >
          Close
        </button>
      </div>
    </div>,
    document.body
  );
}

export default Modal;
