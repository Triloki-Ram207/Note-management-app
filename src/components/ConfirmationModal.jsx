import React from 'react';
import '../cssFile/confirmationModal.css'

function ConfirmationModal({ modalData, setModalData }) {
  return (
    <div className="modal-overlay">
      <div className="modal-box">
        <h2 className="modal-title">{modalData.text1}</h2>
        <p className="modal-message">{modalData.text2}</p>
        <div className="modal-actions">
          <button
            onClick={() => setModalData(null)}
            className="modal-btn cancel-btn"
          >
            {modalData.btn1}
          </button>
          <button
            onClick={modalData.handler}
            className="modal-btn confirm-btn"
          >
            {modalData.btn2}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ConfirmationModal;
