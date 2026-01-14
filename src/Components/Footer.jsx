import React from 'react';
const Footer = () => {
  return (<>
  <footer style={{ textAlign: 'center' }}> 
    { /* En JSX style no es un string, es un json object */ }
    <p>&copy; Event Planner. Todos los derechos reservados.</p>
  </footer>
  </>)
}

export default Footer