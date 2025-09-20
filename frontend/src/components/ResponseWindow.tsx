import React from 'react';

interface Props {
  reply: string;
}

const ResponseWindow: React.FC<Props> = ({ reply }) => {
  return (
    <div className="response-window">
      <h2>AI Response:</h2>
      <div className="response-content">{reply}</div>
    </div>
  );
};

export default ResponseWindow;
