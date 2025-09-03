import React from 'react';

import StudentRegistrationForm from './StudentRegistrationForm';
import Header from './Header';
import Content from './Content';
import List from './List';
import Footer from './Footer';

function App() {
  return (
    <div className="App">
      <Header />
      <main>
        <Content />
        <List />
      </main>
      <Footer />
    </div>
  );
}

export default App;
