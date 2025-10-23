import React from 'react';
import homeImage from '../images/ev.jpg';

function Home() {
  return (
    <div
      className="d-flex flex-column flex-md-row justify-content-center align-items-center vh-100 vw-100 text-center p-4"
      style={{ background:"#e0f7fa" }}
    >
      {/* Left Text */}
      <div className="flex-fill">
        <h1 className="mb-4">
          Driving electric is a choice. <br />
          Monitoring your battery is a responsibility. <br />
          Passport your battery for peace of mind.
        </h1>
      </div>

      {/* Right Image */}
      <div className="flex-fill">
        <img
          src={homeImage}
          className="img-fluid rounded shadow"
          alt="Electric Vehicle with Battery Passport"
          style={{ maxWidth: '500px', height: 'auto' }}
        />
      </div>
    </div>
  );
}

export default Home;
