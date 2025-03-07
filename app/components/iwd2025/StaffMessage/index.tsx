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
];

const endpoint = `${process.env.NEXT_PUBLIC_PLA_USER_SERVICE_URL}contactdetail/send-personal-mail`;

const StaffMessage = () => {
  const [selectedIndex, setSelectedIndex] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const selectedStaff = staffs[selectedIndex];

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const name = formData.get("name") as string;
    const message = formData.get("message") as string;
    console.log(name, message, form, selectedStaff);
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
