/* eslint-disable @next/next/no-img-element */
import { useState } from "react";
import styles from "./style.module.css";
const staffs = [
  {
    name: "Edidiong James",
    post: "Admin Manager",
    image: "eaee36f57dde60da0d5332ef66eab52f.jpg",
    email: "xarmzon@gmail.com",
  },
  {
    name: "Ajibola Adenike",
    post: "Product Manager",
    image: "1741347572641.jpg",
    email: "xarmzon@gmail.com",
  },
  {
    name: "Unknown Name",
    post: "Unknown Post",
    image: "4fd6ea1d16118d361c91c116437819eb.jpg",
    email: "xarmzon@gmail.com",
  },
  {
    name: "Unknown Name",
    post: "Unknown Post",
    image: "5ac96bcd7fb1ce4e5b4a0591e8e17fc2.jpg",
    email: "xarmzon@gmail.com",
  },
  {
    name: "Unknown Name",
    post: "Unknown Post",
    image: "7b7136dba0905b8fe022d189f2169668.jpg",
    email: "xarmzon@gmail.com",
  },
  {
    name: "Unknown Name",
    post: "Unknown Post",
    image: "37fbb45d322f6e2b5ecc35710b1dd745.jpg",
    email: "xarmzon@gmail.com",
  },
  {
    name: "Unknown Name",
    post: "Unknown Post",
    image: "43bcc5e8746be9366fc4bec3184a64b4.jpg",
    email: "xarmzon@gmail.com",
  },
  {
    name: "Unknown Name",
    post: "Unknown Post",
    image: "dc9971c080b8f062861ace5a4a04b91e.jpg",
    email: "xarmzon@gmail.com",
  },
  {
    name: "Unknown Name",
    post: "Unknown Post",
    image: "e36369d145c409d034fd4aa5b2a30b8e.jpg",
    email: "xarmzon@gmail.com",
  },
];

const endpoint = `${process.env.NEXT_PUBLIC_PLA_USER_SERVICE_URL}contactdetail/send-personal-mail`;

const StaffMessage = () => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState("");
  const [error, setError] = useState(false);
  const selectedStaff = staffs[selectedIndex];

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const senderName = formData.get("name") as string;
    const message = formData.get("message") as string;
    const staffEmail = selectedStaff.email;
    const fullName = selectedStaff.name;

    setSubmitting(true);
    setError(false);
    setSubmitMessage("");
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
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
      //   setSubmitMessage(data.message);
      //   (form[0] as HTMLInputElement).value = "";
      //   (form[1] as HTMLTextAreaElement).value = "";
    } catch (error) {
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
  };

  return (
    <section className={styles.container}>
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
            placeholder="Say something about them"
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
            <button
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
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StaffMessage;
