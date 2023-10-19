import React from "react";
import styles from "./Contact.module.css";
const {
  contactButton,
  contactFormLabel,
  contactPlaceHolder,
  contactFormInput,
  contactFormGroup,
  contactFormTextArea,
  contactFormSubGroup,
} = styles;

const ContactForm = () => {
  return (
    <div className="container  d-flex justify-content-center align-items-center mt-5">
      <form className={` ${contactFormGroup}`}>
        <div className={`form-group${contactFormSubGroup}`}>
          <label htmlFor="firstName" className={contactFormLabel}>
            First Name
          </label>
          <input
            type="text"
            className={`form-control ${contactPlaceHolder} ${contactFormInput}`}
            placeholder="Enter your first name here"
          />
        </div>
        <div className={`form-group${contactFormSubGroup}`}>
          <label htmlFor="lastName" className={contactFormLabel}>
            Last Name
          </label>
          <input
            type="text"
            className={`form-control ${contactPlaceHolder} ${contactFormInput}`}
            placeholder="Enter your last name here"
          />
        </div>
        <div className={`form-group${contactFormSubGroup}`}>
          <label htmlFor="exampleInputEmail1" className={contactFormLabel}>
            Email
          </label>
          <input
            type="email"
            className={`form-control ${contactPlaceHolder} ${contactFormInput}`}
            placeholder="Enter your email here"
          />
        </div>
        <div className={`form-group${contactFormSubGroup}`}>
          <label htmlFor="message" className={contactFormLabel}>
            Message
          </label>
          <textarea
            className={`form-control ${contactPlaceHolder} ${contactFormTextArea}`}
            rows={10}
            placeholder="Enter your message here"
          ></textarea>
        </div>

        <div className="d-grid gap-2">
          <button type="submit" className={`btn btn-primary ${contactButton}`}>
            Submit
          </button>
        </div>
      </form>
    </div>
  );
};

export default ContactForm;
