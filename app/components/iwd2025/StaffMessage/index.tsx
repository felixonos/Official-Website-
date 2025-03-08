"use client";
/* eslint-disable @next/next/no-img-element */
import { useRef, useState } from "react";
import styles from "./style.module.css";
import Link from "next/link";

const staffs = [
  {
    name: "Edidiong James",
    post: "Admin Manager",
    image: "eaee36f57dde60da0d5332ef66eab52f.jpg",
    email: "ejames@penaid.co",
  },
  {
    name: "Adenike Ajibola",
    post: "Project Manager",
    image: "1741347572641.jpg",
    email: "aajibola@penaid.co",
  },
  {
    name: "Azeezat Akintobi",
    post: "Collections & Reconciliation Officer",
    image: "untitled-227.jpg",
    email: "aakintobi@penaid.co",
  },
  {
    name: "Alice Irem",
    post: "Lead, Recovery & Remediation Officer",
    image: "5ac96bcd7fb1ce4e5b4a0591e8e17fc2.jpg",
    email: "airem@penaid.co",
  },
  {
    name: "Awawu Abdulramon",
    post: "Recovery Intern",
    image: "7b7136dba0905b8fe022d189f2169668.jpg",
    email: "aramon@penaid.co",
  },
  {
    name: "Uforo Emmanuel",
    post: "Branch Sales Officer",
    image: "37fbb45d322f6e2b5ecc35710b1dd745.jpg",
    email: "uemmanuel@penaid.co",
  },
  {
    name: "Jennifer Ordu",
    post: "Client Service Officer",
    image: "43bcc5e8746be9366fc4bec3184a64b4.jpg",
    email: "jordu@penaid.co",
  },
  {
    name: "Atinuke Akinola",
    post: "Business Analyst",
    image: "dc9971c080b8f062861ace5a4a04b91e.jpg",
    email: "takintola@penaid.co",
  },
  {
    name: "Yetunde Ehuwa",
    post: "Client Service Officer",
    image: "e36369d145c409d034fd4aa5b2a30b8e.jpg",
    email: "yehuwa@penaid.co",
  },
  {
    name: "Boluwatife Kuponiyi",
    post: "Lead, Verification & Evaluation",
    image: "untitled-68.jpg",
    email: "bkuponiyi@penaid.co",
  },
  {
    name: "Olufunmilayo Hassan",
    post: "Lead, Collections & Reconciliation",
    image: "untitled-121.jpg",
    email: "fhassan@penaid.co",
  },
  {
    name: "Vivian Edemekong",
    post: "Branch Sales Officer",
    image: "untitled-94.jpg",
    email: "vedemekong@penaid.co",
  },
  {
    name: "Ganiyat Adebesin",
    post: "Recovery & Remediation Officer",
    image: "untitled-390.jpg",
    email: "aadebesin@penaid.co",
  },
  {
    name: "Esther Obi",
    post: "Client Service officer",
    image: "untitled-107.jpg",
    email: "eobi@penaid.co",
  },
  {
    name: "Nike Tejumola",
    post: "Admin Officer",
    image: "untitled-0000001.jpg",
    email: "tejumolafolake064@gmail.com",
  },
  {
    name: "Chikasienu Nwanma",
    post: "Verification & Evaluation Officer",
    image: "untitled-000002.jpg",
    email: "knwanma@penaid.co",
  },
  {
    name: "Fatima Umar",
    post: "Agent",
    image: "untitled-85.jpg",
    email: "fimar@penaid.ng",
  },
  {
    name: "Okoloeze Chidimma Celestina",
    post: "Verification and Evaluation Intern",
    image: "untitled-0003.jpg",
    email: "cokoloeze@penaid.co",
  },
  {
    name: "Ayomide Metilelu",
    post: "Brand Manager, Intern",
    image: "untitled-0004.jpg",
    email: "ametilelu@penaid.co",
  },
];

const endpoint = `${process.env.NEXT_PUBLIC_PLA_USER_SERVICE_URL}contactdetail/send-personal-mail`;

const StaffMessage = () => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState("");
  const [error, setError] = useState(false);
  const selectedStaff = staffs[selectedIndex];

  const containerRef = useRef<HTMLDivElement>(null);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const senderName = formData.get("name") as string;
    const message = formData.get("message") as string;
    const staffEmail = selectedStaff.email?.trim();
    const fullName = selectedStaff.name;

    setSubmitting(true);
    setError(false);
    setSubmitMessage("");
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          tenantId: "penaid",
          "content-type": "application/json",
        },
        body: JSON.stringify({
          fullName,
          staffEmail,
          message,
          senderName,
        }),
      });
      if (!response.ok) {
        throw new Error(
          "An error occurred, please try again or contact support."
        );
      }
      const data = await response.json();
      console.log(data);
      setSubmitMessage(data.data || "Message sent successfully.");
      (form[0] as HTMLInputElement).value = "";
      (form[1] as HTMLTextAreaElement).value = "";
    } catch (error) {
      console.log("Error-->", error);
      setError(true);
      setSubmitMessage(
        "An error occurred, please try again or contact support."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const changeSelectedIndex = (index: number) => () => {
    setSelectedIndex(index);
    submitMessage && setSubmitMessage("");
    containerRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section ref={containerRef} id="view" className={styles.container}>
      <header className={styles.header}>
        <img src="/assets/images/iwd2025/flower.svg" alt="Icon" />
        <h2>
          <span>Say something about our heroes</span>
        </h2>
        <img src="/assets/images/iwd2025/flower.svg" alt="Icon" />
      </header>

      <div className={styles.staff}>
        <div className={styles.staffImage}>
          <img
            src={`/assets/images/iwd2025/staff/${staffs[selectedIndex].image}`}
            alt={selectedStaff.name}
          />
        </div>
        <div className={styles.staffInfo}>
          <h3>{selectedStaff.name}</h3>
          <p>{selectedStaff.post}</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className={styles.form}>
        {submitMessage && (
          <p
            className={`${styles.submitMessage} ${
              error ? styles.submitMessageError : ""
            }`}
          >
            {submitMessage}
          </p>
        )}

        <div className={styles.formGroup}>
          <label htmlFor="name">What&apos;s your name?</label>
          <input
            type="text"
            id="name"
            name="name"
            placeholder="Your name here"
            required
            minLength={3}
            disabled={submitting}
          />
        </div>
        <div className={styles.formGroup}>
          <label htmlFor="message">Send your message</label>
          <textarea
            id="message"
            name="message"
            placeholder={`Say something about ${selectedStaff.name}`}
            required
            minLength={10}
            disabled={submitting}
          ></textarea>
        </div>
        <div className={styles.formGroup}>
          <button
            disabled={submitting}
            className="penaid-gradient-2"
            type="submit"
          >
            {submitting ? "Sending..." : "Send message"}
          </button>
        </div>
      </form>

      <div className={styles.staffList}>
        <header className={styles.staffListHeader}>
          <h4>
            Click on a hero&apos;s picture below to make a comment about them
          </h4>
        </header>
        <div className={styles.staffListItems}>
          {staffs.map((staff, index) => (
            <Link
              href="/iwd2025/#view"
              title={staff.name}
              key={index}
              onClick={changeSelectedIndex(index)}
              className={`${styles.staffListItem} ${
                selectedIndex === index ? styles.selectedStaffListItem : ""
              }`}
            >
              <img
                src={`/assets/images/iwd2025/staff/${staff.image}`}
                alt={staff.name}
              />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StaffMessage;
