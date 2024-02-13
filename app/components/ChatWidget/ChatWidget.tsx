import { useState, useRef } from "react";
import { Button } from "react-bootstrap";
import { BsChatSquare } from "react-icons/bs"; // Import the chat icon
import styles from "./ChatWidget.module.css"; // Import CSS module for styling

const ChatWidget = () => {
  const [showWidget, setShowWidget] = useState(false);
  const iframeRef = useRef(null) as any

  const toggleWidget = () => {
    setShowWidget(!showWidget);
  };

  const handleIframeLoad = () => {
    if (iframeRef.current) {
      const { contentWindow } = iframeRef.current;
      if (contentWindow && contentWindow.document && contentWindow.document.body) {
        const { scrollWidth, scrollHeight } :any= contentWindow.document.body;
        iframeRef.current.width = `${scrollWidth}px`;
        iframeRef.current.height = `${scrollHeight}px`;
      }
    }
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
          ref={iframeRef}
          onLoad={handleIframeLoad}
        />
      )}
    </div>
  );
};

export default ChatWidget;
