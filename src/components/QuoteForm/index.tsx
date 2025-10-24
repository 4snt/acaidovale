import React, { useState, useEffect, useRef } from 'react';
import './QuoteForm.css';
import Modal from 'react-modal';
import { sendMail } from './sendemail';
import { Box } from '@mui/material';
import flatpickr from 'flatpickr';
import 'flatpickr/dist/themes/material_blue.css';

interface IFormData {
  name: string;
  contact: string;
  service: string;
  date: string;
}

interface QuoteFormProps {
  isModal?: boolean;
  onClose?: () => void;
}

export const QuoteForm: React.FC<QuoteFormProps> = ({ isModal = false, onClose }) => {
  const [contactType, setContactType] = useState<'email' | 'cellphone'>('email');
  const [formData, setFormData] = useState<IFormData>({
    name: '',
    contact: '',
    service: '',
    date: '',
  });
  const [showGDPRModal, setShowGDPRModal] = useState(false);
  const datePickerRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (datePickerRef.current) {
      flatpickr(datePickerRef.current, {
        enableTime: true,
        dateFormat: 'Y-m-d H:i',
        onChange: (selectedDates) => {
          setFormData((prev) => ({ ...prev, date: selectedDates[0].toISOString() }));
        },
      });
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowGDPRModal(true);
  };

  const handleGDPRConfirm = async () => {
    setShowGDPRModal(false);

    if (!formData.name || !formData.contact || !formData.service) {
      alert('Please fill in all fields');
      return;
    }

    if (!formData.service) {
      alert('Please select a service');
      return;
    }

    try {
      const response = await sendMail(
        formData.name,
        formData.contact,
        formData.service,
        new Date(formData.date).toISOString()
      );

      if (!response.success) {
        throw new Error(`Server error: ${response.message}`);
      }

      setFormData({
        name: '',
        contact: '',
        service: '',
        date: '',
      });

      alert('Form submitted successfully!');
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      alert(`Error submitting form\nDetails: ${errorMessage}`);
    }
  };

  return (
    <>
      {isModal && (
        <Modal
          isOpen={true}
          onRequestClose={onClose}
          className="quote-modal"
          overlayClassName="quote-overlay"
        >
          <div className="quote-form-container expanded">
            <button className="close-modal" onClick={onClose}>
              &times;
            </button>
            <h2 className="tagline">"Request a quote and enjoy guaranteed quality services!"</h2>

            <form className="quote-form" onSubmit={handleSubmit}>
              <input
                type="text"
                placeholder="Your Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />

              <div className="contact-row">
                <input
                  type={contactType === 'email' ? 'email' : 'tel'}
                  placeholder={contactType === 'email' ? 'Email Address' : 'Phone Number'}
                  value={formData.contact}
                  onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                  required
                />
                <div className="contact-toggle">
                  <button
                    type="button"
                    className={contactType === 'email' ? 'active' : ''}
                    onClick={() => setContactType('email')}
                  >
                    Email
                  </button>
                  <button
                    type="button"
                    className={contactType === 'cellphone' ? 'active' : ''}
                    onClick={() => setContactType('cellphone')}
                  >
                    Phone
                  </button>
                </div>
              </div>

              <select
                value={formData.service}
                onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                required
              >
                <option value="">Select a Service</option>
                <option value="residential">Residential Cleaning</option>
                <option value="commercial">Commercial Cleaning</option>
                <option value="deep">Deep Cleaning</option>
              </select>

              <Box sx={{ width: '100%' }}>
                <input
                  ref={datePickerRef}
                  type="text"
                  placeholder="Select Date & Time"
                  className="date-picker-input"
                  readOnly
                />
              </Box>

              <div className="rating-inline">
                <div className="stars">★ ★ ★ ★ ★</div>
                <p className="rating-text">5/5 • Over 150 positive reviews</p>
              </div>

              <button type="submit" className="submit-button">
                Request Quote
              </button>
            </form>
          </div>
        </Modal>
      )}

      <div className={`quote-form-container ${!isModal ? 'expanded' : ''}`}>
        <h2 className="tagline">"Request a quote and enjoy guaranteed quality services!"</h2>

        <form className="quote-form" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Your Name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
          />

          <div className="contact-row">
            <input
              type={contactType === 'email' ? 'email' : 'tel'}
              placeholder={contactType === 'email' ? 'Email Address' : 'Phone Number'}
              value={formData.contact}
              onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
              required
            />
            <div className="contact-toggle">
              <button
                type="button"
                className={contactType === 'email' ? 'active' : ''}
                onClick={() => setContactType('email')}
              >
                Email
              </button>
              <button
                type="button"
                className={contactType === 'cellphone' ? 'active' : ''}
                onClick={() => setContactType('cellphone')}
              >
                Phone
              </button>
            </div>
          </div>

          <select
            value={formData.service}
            onChange={(e) => setFormData({ ...formData, service: e.target.value })}
            required
          >
            <option value="">Select a Service</option>
            <option value="residential">Residential Cleaning</option>
            <option value="commercial">Commercial Cleaning</option>
            <option value="deep">Deep Cleaning</option>
          </select>

          <Box sx={{ width: '100%' }}>
            <input
              ref={datePickerRef}
              type="text"
              placeholder="Select Date & Time"
              className="date-picker-input"
              readOnly
            />
          </Box>

          <div className="rating-inline">
            <div className="stars">★ ★ ★ ★ ★</div>
            <p className="rating-text">5/5 • Over 150 positive reviews</p>
          </div>

          <button type="submit" className="submit-button">
            Request Quote
          </button>
        </form>
      </div>

      <Modal
        isOpen={showGDPRModal}
        onRequestClose={() => setShowGDPRModal(false)}
        className="gdpr-modal"
        overlayClassName="gdpr-overlay"
      >
        <h3>GDPR Agreement</h3>
        <p>
          I consent to having this website store my submitted information and contact me via email, text, or phone.
          Messages will come from Achei Solutions INC. Standard text message fees may apply.
          You can opt out anytime by replying "STOP" or "UNSUBSCRIBE." Terms and Privacy Policy can be found at
          <a href="https://achei.us/privacy" target="_blank" rel="noopener noreferrer">achei.us/privacy</a>.
        </p>
        <div className="modal-buttons">
          <button onClick={() => setShowGDPRModal(false)}>Cancel</button>
          <button onClick={handleGDPRConfirm}>Agree & Submit</button>
        </div>
      </Modal>
    </>
  );
};
