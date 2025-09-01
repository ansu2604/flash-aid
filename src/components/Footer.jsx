import React from 'react';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <h3>FLASHAID</h3>
        <p>Providing 24/7 emergency ambulance service with just one click.</p>
        <p>📍 Kolkata, India | 📞 1800-112-911 | ✉️ support@flashaid.in</p>
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} FLASHAID. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
