 import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { logEvent } from '../utils/log';  

const RedirectHandler = () => {
  const { shortcode } = useParams();

  useEffect(() => {
    const mockRedirectMap = {
      xyz123: 'https://example.com'
    };

    const longUrl = mockRedirectMap[shortcode];

    if (longUrl) {
      logEvent('frontend', 'info', 'page', `Redirecting to ${longUrl} for shortcode: ${shortcode}`);  
      window.location.href = longUrl;
    } else {
      logEvent('frontend', 'warn', 'page', `Invalid or expired shortcode: ${shortcode}`);  
      alert('Invalid or expired shortcode');
    }
  }, [shortcode]);

  return <p style={{ color: 'white', padding: '20px' }}>Redirecting...</p>;
};

export default RedirectHandler;
