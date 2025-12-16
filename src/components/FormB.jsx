import { useForm } from 'react-hook-form';

function FormB() {
  const { 
    register, 
    handleSubmit, 
    formState: { errors, isValid } 
  } = useForm({
    mode: 'onChange'
  });

  const onSubmit = (data) => {
    console.log('FormB данные:', data);
  };

  return (
    <div className="form-container">
      <h2 className="form-title">Версия B (useForm) с валидацией</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="form-group">
          <label htmlFor="login-b">Логин</label>
          <input
            id="login-b"
            type="text"
            placeholder="Введите логин"
            {...register('login', { 
              required: 'Логин не может быть пустым'
            })}
            style={{
              borderColor: errors.login ? 'red' : '#ddd'
            }}
            className={errors.login ? 'error' : ''}
          />
          {errors.login && (
            <p className="error-message">{errors.login.message}</p>
          )}
        </div>
        <div className="form-group">
          <label htmlFor="password-b">Пароль</label>
          <input
            id="password-b"
            type="password"
            placeholder="Введите пароль"
            {...register('password', { 
              required: 'Пароль не может быть пустым',
              minLength: {
                value: 4,
                message: 'Пароль должен быть не меньше 4 символов'
              }
            })}
            style={{
              borderColor: errors.password ? 'red' : '#ddd'
            }}
            className={errors.password ? 'error' : ''}
          />
          {errors.password && (
            <p className="error-message">{errors.password.message}</p>
          )}
        </div>
        <button 
          type="submit" 
          className="submit-button"
          disabled={!isValid}
        >
          Отправить
        </button>
      </form>
    </div>
  );
}

export default FormB;

