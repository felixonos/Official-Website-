import { useState } from "react";
import { Button } from "react-bootstrap";
import { BsChatSquare } from "react-icons/bs"; // Import the chat icon
import styles from "./ChatWidget.module.css"; // Import CSS module for styling

const ChatWidget = () => {
  const [showWidget, setShowWidget] = useState(false);

  const toggleWidget = () => {
    setShowWidget(!showWidget);
  };

  return (
    <div className={styles.container}>
      <div className={styles.toggleButtonContainer}>
        <Button onClick={toggleWidget} className={styles.toggleButton}>
          <BsChatSquare /> {/* Use the chat icon */}
        </Button>
      </div>
      {showWidget && (
        <iframe
          title="Chat Widget"
          src="https://1343.3cx.cloud/penaid"
          className={styles.chatWidget}
          width="300"
          height="400"
          allow="camera; microphone; autoplay; encrypted-media"
        />
      )}
    </div>
  );
};

export default ChatWidget;
