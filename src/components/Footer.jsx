import React from "react";

function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      © {year} React Basics — All rights reserved.
    </footer>
  );
}

export default Footer;
