
import React, { useEffect } from "react";

const ChatWidget = () => {
  useEffect(() => {
    const script = document.createElement("script");
    script.defer = true;
    script.src = "https://downloads-global.3cx.com/downloads/livechatandtalk/v1/callus.js";
    script.id = "tcx-callus-js";
    script.charset = "utf-8";
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  return (
    <div>
      {/* Use the below code snippet to provide real-time updates */}
      <call-us-selector
        phonesystem-url="https://1343.3cx.cloud/penaid"
        party="penaid"
      ></call-us-selector>
    </div>
  );
};

export default ChatWidget;
