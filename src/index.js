import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import Header from './components/header/header';
import Search from './components/search/search'
import Chats from './components/chats/chats'
import Grp from './components/grouper/grp'
import Foot from './components/footer/foot'
import Dis from './components/display/dis'
import reportWebVitals from './reportWebVitals';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <div className='main'>
      <div className='mobile'>
        <Header />
        <div className='scroll-area'>
          <Search />
          <Grp />
          <Chats />
        </div>
        <Foot />
      </div>
      <div className='desktop-view'>
        <Dis />
      </div>
    </div>  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();