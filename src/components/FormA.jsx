import { useState } from 'react';

function FormA() {
  const [login, setLogin] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('FormA данные:', { login, password });
  };

  return (
    <div className="form-container">
      <h2 className="form-title">Версия A (useState)</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="login-a">Логин</label>
          <input
            id="login-a"
            type="text"
            value={login}
            onChange={(e) => setLogin(e.target.value)}
            placeholder="Введите логин"
          />
        </div>
        <div className="form-group">
          <label htmlFor="password-a">Пароль</label>
          <input
            id="password-a"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Введите пароль"
          />
        </div>
        <button type="submit" className="submit-button">
          Отправить
        </button>
      </form>
    </div>
  );
}

export default FormA;

