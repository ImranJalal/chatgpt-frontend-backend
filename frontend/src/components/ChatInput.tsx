import React from 'react';

interface Props {
  message: string;
  setMessage: (msg: string) => void;
  onSend: () => void;
  loading: boolean;
}

const ChatInput: React.FC<Props> = ({ message, setMessage, onSend, loading }) => {
  return (
    <div>
      <textarea
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Type your message..."
        rows={4}
        cols={50}
      />
      <br />
      <button onClick={onSend} disabled={loading || !message.trim()}>
        {loading ? 'Sending...' : 'Send'}
      </button>
    </div>
  );
};

export default ChatInput;
