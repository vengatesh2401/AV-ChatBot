import './App.css';

function App() {
  return (
    <div className="App">
      <div className="sidebar">
        <div className="uppersidebar">
          <div className="uppersidebarTop"><img src="https://via.placeholder.com/32" alt="Logo" className="logo"/><span className="brand">AV-ChatBot</span></div>
          <button className="midBtn"><img src="https://via.placeholder.com/16" alt="New chat" className="addBtn"/>New Chat</button>
          <div className="uppersidebarBottom">
            <button className="query"><img src="https://via.placeholder.com/12" alt="Query"/>What is Programming ?</button>
           <button className="query"><img src="https://via.placeholder.com/12" alt="Query"/>How to use an API </button>
          </div>
        </div>
        <div className="lowersidebar">
          <div className="listitems"><img src="https://via.placeholder.com/12" alt="Home" className="listitemsImg"/>Home</div>
          <div className="listitems"><img src="https://via.placeholder.com/12" alt="Saved" className="listitemsImg"/>Save</div>
          <div className="listitems"><img src="https://via.placeholder.com/12" alt="Upgrade" className="listitemsImg"/>Upgrade to Pro</div>

        </div>
      </div>
      <div className="main">
        <div className="chat">
          <img className='chatImg'src="https://via.placeholder.com/24" alt="User"/><p className="txt">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
        </div>
        <div className="chat bot">
          <img className='chatImg'src="https://via.placeholder.com/24" alt="Logo"/><p className="txt">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
        </div>
        <div className="chatfooter">
          <div className="inp">
            <input type="text" placeholder='Send a message'  /><button className="send"><img src="https://via.placeholder.com/16" alt="Send"/></button>
          </div>
          <p>AV-ChatBot. Free Research Preview. Our goal is to make AI systems more natural and safe to interact with. Your feedback will help us improve.</p>
        </div>
      </div>
    </div>
  );
}

export default App;
