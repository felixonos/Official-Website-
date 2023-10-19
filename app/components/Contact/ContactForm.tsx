"use client";
import React from "react";
import styles from "./Contact.module.css";
import { Formik, Field, Form, ErrorMessage } from "formik";
import * as Yup from "yup";
import callApi from "@/app/utils/callApi";

const {
  contactButton,
  contactFormLabel,
  contactPlaceHolder,
  contactFormInput,
  contactFormGroup,
  contactFormTextArea,
  contactFormSubGroup,
  contactFormError,
} = styles;

const ContactForm: React.FC = () => {
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const initialValues = {
    firstName: "",
    lastName: "",
    email: "",
    message: "",
  };

  const validationSchema = Yup.object({
    firstName: Yup.string().required("First Name is required"),
    lastName: Yup.string().required("Last Name is required"),
    email: Yup.string().email("Invalid email format").required("Email is required"),
    message: Yup.string().required("Message is required"),
  });

  const handleSubmit = (values: typeof initialValues, { resetForm }: { resetForm: () => void }) => {
    // Handle your API request here (e.g., using Axios)
     setIsSubmitting(true);
    callApi("/contactdetail/send-form-entry", "POST", values)
      .then((res) => {
        console.log(res);
      })
      .catch((err) => {
        console.log(err);
      });
    console.log("Form values:", values);

    // Reset the form after submission
    resetForm();
    setIsSubmitting(false);
  };

  return (
    <div className="container d-flex justify-content-center align-items-center mt-5">
      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        {() => (
          <Form className={` ${contactFormGroup}`}>
            <div className={`form-group${contactFormSubGroup}`}>
              <label htmlFor="firstName" className={contactFormLabel}>
                First Name
              </label>
              <Field
                type="text"
                name="firstName"
                className={`form-control ${contactPlaceHolder} ${contactFormInput}`}
                placeholder="Enter your first name here"
              />
              <ErrorMessage
                name="firstName"
                component="div"
                className={`text-danger ${contactFormError}`}
              />
            </div>

            <div className={`form-group${contactFormSubGroup}`}>
              <label htmlFor="lastName" className={contactFormLabel}>
                Last Name
              </label>
              <Field
                type="text"
                name="lastName"
                className={`form-control ${contactPlaceHolder} ${contactFormInput}`}
                placeholder="Enter your last name here"
              />
              <ErrorMessage
                name="lastName"
                component="div"
                className={`text-danger ${contactFormError}`}
              />
            </div>

            <div className={`form-group${contactFormSubGroup}`}>
              <label htmlFor="email" className={contactFormLabel}>
                Email
              </label>
              <Field
                type="email"
                name="email"
                className={`form-control ${contactPlaceHolder} ${contactFormInput}`}
                placeholder="Enter your email here"
              />
              <ErrorMessage
                name="email"
                component="div"
                className={`text-danger ${contactFormError}`}
              />
            </div>

            <div className={`form-group${contactFormSubGroup}`}>
              <label htmlFor="message" className={contactFormLabel}>
                Message
              </label>
              <Field
                as="textarea"
                name="message"
                className={`form-control ${contactPlaceHolder} ${contactFormTextArea}`}
                rows={10}
                placeholder="Enter your message here"
              />
              <ErrorMessage
                name="message"
                component="div"
                className={`text-danger ${contactFormError}`}
              />
            </div>

            <div className="d-grid gap-2 mt-4">
              <button
                type="submit"
                className={`btn btn-primary ${contactButton}`}
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <span
                    className="spinner-border spinner-border-sm"
                    role="status"
                    aria-hidden="true"
                  ></span>
                ) : (
                  "Submit"
                )}
              </button>
            </div>
          </Form>
        )}
      </Formik>
    </div>
  );
};
export default ContactForm;
