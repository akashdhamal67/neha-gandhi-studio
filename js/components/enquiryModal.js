import { escapeHtml } from '../utils/mediaSlot.js?v=41';

export function renderEnquiryModal() {
  return `
    <div class="modal-backdrop" id="enquiry-modal" role="dialog" aria-modal="true" aria-labelledby="enquiry-modal-title" aria-hidden="true">
      <div class="modal-panel pattern-kolam">
        <button type="button" class="modal-close" id="enquiry-modal-close" aria-label="Close enquiry dialog">
          &times;
        </button>

        <span class="kicker kicker-accent">Neha Gandhi Studio</span>
        <h2 class="modal-title" id="enquiry-modal-title">Pre-Book &amp; Enquire</h2>
        <div>
          <span class="modal-subject-pill" id="enquiry-subject-pill">Private Studio Appointment</span>
        </div>

        <div id="enquiry-form-container">
          <form class="modal-form" id="enquiry-form">
            <input type="hidden" id="enquiry-subject-input" name="subject" value="Private Studio Appointment" />

            <div class="modal-row-2">
              <div>
                <label class="customisation-field-label" for="enquiry-type">Enquiry Type</label>
                <select class="editorial-select" id="enquiry-type" name="enquiryType">
                  <option value="Pre-Book Piece">Pre-Book Piece</option>
                  <option value="Styling & Fit Enquiry">Styling &amp; Fit Enquiry</option>
                  <option value="Private Studio Appointment">Private Studio Appointment</option>
                  <option value="Virtual Consultation">Virtual Consultation</option>
                </select>
              </div>
              <div>
                <label class="customisation-field-label" for="enquiry-event-month">Occasion / Timeline</label>
                <input
                  type="text"
                  class="editorial-input"
                  id="enquiry-event-month"
                  name="eventMonth"
                  placeholder="e.g. Festive / Wedding"
                />
              </div>
            </div>

            <div>
              <label class="customisation-field-label" for="enquiry-name">Full Name *</label>
              <input
                type="text"
                class="editorial-input"
                id="enquiry-name"
                name="fullName"
                required
                placeholder="Your full name"
              />
            </div>

            <div class="modal-row-2">
              <div>
                <label class="customisation-field-label" for="enquiry-email">Email Address *</label>
                <input
                  type="email"
                  class="editorial-input"
                  id="enquiry-email"
                  name="email"
                  required
                  placeholder="name@example.com"
                />
              </div>
              <div>
                <label class="customisation-field-label" for="enquiry-phone">WhatsApp / Telephone *</label>
                <input
                  type="tel"
                  class="editorial-input"
                  id="enquiry-phone"
                  name="phone"
                  required
                  placeholder="+91 ..."
                />
              </div>
            </div>

            <div>
              <label class="customisation-field-label" for="enquiry-notes">Preferred Sizing or Appointment Notes</label>
              <textarea
                class="editorial-textarea"
                id="enquiry-notes"
                name="notes"
                rows="3"
                placeholder="Share your preferred occasion, size notes, or preferred studio appointment time..."
              ></textarea>
            </div>

            <button type="submit" class="btn-editorial btn-editorial-accent" style="width: 100%; margin-top: 4px;">
              Submit Enquiry
            </button>

            <p class="design-collection-note">
              Neha Gandhi Studio presents small, curated collections. No online checkout—our studio responds personally to confirm availability and appointments.
            </p>
          </form>
        </div>

        <div id="enquiry-success-container" class="modal-success" hidden>
          <p class="section-heading" style="font-size: 1.65rem;">Enquiry Recorded</p>
          <p class="section-lead" style="font-size: 0.9rem;">
            Thank you for reaching out to Neha Gandhi Studio. Below is your enquiry summary.
          </p>
          <div class="modal-success-summary" id="enquiry-success-summary"></div>
          <p class="design-collection-note">
            Note: Direct studio email/WhatsApp delivery will be connected once official contact credentials are supplied.
          </p>
          <button type="button" class="btn-editorial btn-editorial-sm" id="enquiry-done-btn" style="align-self: flex-start;">
            Return to Studio
          </button>
        </div>
      </div>
    </div>
  `;
}

export function formatEnquirySummary({ subject, enquiryType, eventMonth, fullName, email, phone, notes }) {
  return `
    <div><strong>Reference:</strong> ${escapeHtml(subject)}</div>
    <div><strong>Enquiry Type:</strong> ${escapeHtml(enquiryType)}</div>
    <div><strong>Client:</strong> ${escapeHtml(fullName)}</div>
    <div><strong>Contact:</strong> ${escapeHtml(email)} · ${escapeHtml(phone)}</div>
    ${eventMonth ? `<div><strong>Occasion / Timeline:</strong> ${escapeHtml(eventMonth)}</div>` : ''}
    ${notes ? `<div><strong>Notes:</strong> ${escapeHtml(notes)}</div>` : ''}
  `;
}
