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
      <div className="login-background">
        <div className="login-card">
          <div className="avatar-container">
            <img 
              src="https://cdn-icons-png.flaticon.com/512/785/785116.png" 
              alt="Pooh Icon" 
              className="pooh-avatar" 
            />
          </div>
          <h2>Winnie the Pooh</h2>
          <p className="subtitle">ท่องโลกดินแดนป่าร้อยเอเคอร์ 🍯✨</p>
          
          {error && <p className="error-msg">{error}</p>}

          <form onSubmit={handleLogin}>
            <div className="input-box">
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Username (admin)"
                required
              />
            </div>
            <div className="input-box">
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password (12345678)"
                required
              />
            </div>
            <button type="submit" className="login-btn">เข้าสู่ระบบ 🍯</button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="pooh-container">
      <header className="pooh-header">
        <h1>🍯 วินนีเดอะพูห์ (Winnie the Pooh)</h1>
        <button onClick={handleLogout} className="logout-btn">ออกจากระบบ</button>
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
            <li>🐴 <strong>อียอร์ (Eeyore):</strong> ลาหงอยผู้มีหางปักหมุด</li>
          </ul>
        </div>
      </main>
    </div>
  );
}

export default App;