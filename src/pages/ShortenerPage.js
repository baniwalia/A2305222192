 import React, { useState } from 'react';
import '../styles/theme.css';
import { logEvent } from '../utils/log';  

const ShortenerPage = () => {
  const [urls, setUrls] = useState([{ longUrl: '', validity: '', shortcode: '' }]);

  const handleChange = (index, field, value) => {
    const newUrls = [...urls];
    newUrls[index][field] = value;
    setUrls(newUrls);
  };

  const addField = () => {
    if (urls.length < 5) {
      setUrls([...urls, { longUrl: '', validity: '', shortcode: '' }]);
      logEvent('frontend', 'info', 'page', 'Added new input field for URL entry');
    } else {
      logEvent('frontend', 'warn', 'page', 'Attempted to add more than 5 input fields');
      alert('You can only shorten up to 5 URLs at a time.');
    }
  };

  const handleSubmit = () => {
    const isValid = urls.every((entry) => entry.longUrl && entry.validity);
    if (!isValid) {
      logEvent('frontend', 'error', 'page', 'Submission failed due to missing long URL or validity');
      alert('Please fill all required fields before submitting.');
      return;
    }

    logEvent('frontend', 'info', 'page', `Submitting ${urls.length} URL(s) for shortening`);

 
    console.log('Shortening URLs...', urls);

    
    logEvent('frontend', 'debug', 'page', `Successfully submitted: ${JSON.stringify(urls)}`);
  };

  return (
    <div className="container">
      <div className="card">
        <h1 className="heading"><center>URL Shortener</center></h1>
        {urls.map((entry, index) => (
          <div key={index}>
            <input
              type="url"
              placeholder="Enter long URL"
              value={entry.longUrl}
              onChange={(e) => handleChange(index, 'longUrl', e.target.value)}
            />
            <input
              type="text"
              placeholder="Validity (minutes)"
              value={entry.validity}
              onChange={(e) => handleChange(index, 'validity', e.target.value)}
            />
            <input
              type="text"
              placeholder="Custom Shortcode (optional)"
              value={entry.shortcode}
              onChange={(e) => handleChange(index, 'shortcode', e.target.value)}
            />
          </div>
        ))}
        <button onClick={addField}>+ Add URL</button>
        <button onClick={handleSubmit}>Shorten</button>
      </div>
    </div>
  );
};

export default ShortenerPage;
