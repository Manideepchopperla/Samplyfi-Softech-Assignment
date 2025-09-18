import React from 'react';
import { Spin } from 'antd';

const LoadingSpinner = () => {
  return (
    <div style={{ 
      display: 'flex', 
      justifyContent: 'center', 
      alignItems: 'center', 
      height: '50vh' 
    }}>
      <Spin size="large" tip="Loading users..." />
    </div>
  );
};

export default LoadingSpinner;