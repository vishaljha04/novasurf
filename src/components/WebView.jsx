import React, { useEffect, useRef } from "react";

const WebView = ({ url }) => {
  const webviewRef = useRef(null);

  useEffect(() => {
    if (webviewRef.current && url) {
      webviewRef.current.src = url;
    }
  }, [url]);

  return (
    <webview
      ref={webviewRef}
      style={{
        width: "100%",
        height: "100%",
        border: "none",
      }}
    />
  );
};

export default WebView;
