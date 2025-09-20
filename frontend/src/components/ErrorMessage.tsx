import React from 'react';

interface Props {
  error: string;
}

const ErrorMessage: React.FC<Props> = ({ error }) => {
  return (
    <div className="error">
      <h2>Error:</h2>
      <p>{error}</p>
    </div>
  );
};

export default ErrorMessage;
