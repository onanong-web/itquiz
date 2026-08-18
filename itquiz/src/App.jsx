import React, { useState } from 'react';
import './App.css';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    if (username === 'admin' && password === '12345678') {
      setIsLoggedIn(true);
      setError('');
    } else {
      setError('ชื่อผู้ใช้งานหรือรหัสผ่านไม่ถูกต้อง (User: admin, Pass: 12345678)');
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUsername('');
    setPassword('');
  };

  if (!isLoggedIn) {
    return (
      <div className="login-container">
        <div className="login-box">
          <h2>🔐 เข้าสู่ระบบ (Winnie the Pooh Fan)</h2>
          {error && <p className="error-msg">{error}</p>}
          <form onSubmit={handleLogin}>
            <div className="input-group">
              <label>Username:</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="admin"
                required
              />
            </div>
            <div className="input-group">
              <label>Password:</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="12345678"
                required
              />
            </div>
            <button type="submit" className="login-btn">Log In</button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="pooh-container">
      <header className="pooh-header">
        <h1>🍯 วินนีเดอะพูห์ (Winnie the Pooh) 🍯</h1>
        <button onClick={handleLogout} className="logout-btn">Log Out</button>
      </header>

      <main className="pooh-content">
        <div className="card">
          <img
            src="https://upload.wikimedia.org/wikipedia/en/thumb/f/f1/Winnie_the_Pooh.png/220px-Winnie_the_Pooh.png"
            alt="Winnie the Pooh"
            className="pooh-img"
          />
          <h2>เกี่ยวกับหมีพูห์</h2>
          <p>
            <strong>วินนีเดอะพูห์ (Winnie-the-Pooh)</strong> เป็นหมีน้อยน่ารักตัวสีเหลือง 
            สวมเสื้อสีแดง อาศัยอยู่ในป่าร้อยเอเคอร์ (Hundred Acre Wood) 
            มีนิสัยร่าเริง อบอุ่น และชื่นชอบการกินน้ำผึ้งเป็นชีวิตจิตใจ!
          </p>
        </div>

        <div className="features-section">
          <h3>เพื่อนซี้ในป่าร้อยเอเคอร์</h3>
          <ul>
            <li>🐷 <strong>พิกเล็ต (Piglet):</strong> หมูน้อยตัวจิ๋วเพื่อนรักของพูห์</li>
            <li>🐅 <strong>ทิกเกอร์ (Tigger):</strong> เสือจอมกระโดดเด้งดึ๋ง</li>
            <li>🐰 <strong>แรบบิต (Rabbit):</strong> กระต่ายผู้รักสวนและระเบียบ</li>
            <li>Eeyore <strong>อียอร์ (Eeyore):</strong> ลาหงอยผู้มีหางปักหมุด</li>
          </ul>
        </div>
      </main>
    </div>
  );
}

export default App;