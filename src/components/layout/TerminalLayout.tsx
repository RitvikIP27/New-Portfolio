import React from "react";
import "./terminal.css";

const TerminalLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="terminal-container">
      <div className="terminal-header">
        <div className="dots">
          <span className="dot red" />
          <span className="dot yellow" />
          <span className="dot green" />
        </div>
        <div className="terminal-title">ritvik@cloud:~</div>
      </div>

      <div className="terminal-body">
        {children}
      </div>
    </div>
  );
};

export default TerminalLayout;