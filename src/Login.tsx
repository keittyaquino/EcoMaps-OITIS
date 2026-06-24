import { useState } from 'react';

type AuthMethod = 'email' | 'phone';

type LoginProps = {
  onSuccess: () => void;
};

function Login({ onSuccess }: LoginProps) {
  const [method, setMethod] = useState<AuthMethod>('email');
  const [contact, setContact] = useState('');
  const [code, setCode] = useState('');
  const [codeSent, setCodeSent] = useState(false);
  const [isExistingAccount, setIsExistingAccount] = useState(false);

  const handleSendCode = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!contact.trim()) return;
    setCodeSent(true);
  };

  const handleConfirmCode = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!code.trim()) return;
    onSuccess();
  };

  return (
    <div className="login-shell">
      <div className="auth-card">
        <div className="auth-header">
          <h1>{isExistingAccount ? 'Entrar' : 'Acesse o Eco Maps Oitis'}</h1>
          <p>
            {isExistingAccount
              ? 'Informe seu telefone ou email para receber o código de confirmação.'
              : 'Use seu telefone ou email para receber um código e entrar na plataforma.'}
          </p>
        </div>

        <form onSubmit={codeSent ? handleConfirmCode : handleSendCode} className="auth-form">
          <fieldset className="auth-methods">
            <label className={method === 'email' ? 'selected' : ''}>
              <input
                type="radio"
                name="authMethod"
                value="email"
                checked={method === 'email'}
                onChange={() => setMethod('email')}
              />
              Email
            </label>
            <label className={method === 'phone' ? 'selected' : ''}>
              <input
                type="radio"
                name="authMethod"
                value="phone"
                checked={method === 'phone'}
                onChange={() => setMethod('phone')}
              />
              Telefone
            </label>
          </fieldset>

          <label>
            {method === 'email' ? 'Email' : 'Telefone'}
            <input
              type={method === 'email' ? 'email' : 'tel'}
              value={contact}
              onChange={(event) => setContact(event.target.value)}
              placeholder={method === 'email' ? 'seu@email.com' : '(99) 99999-9999'}
              required
            />
          </label>

          {codeSent ? (
            <label>
              Código de confirmação
              <input
                type="text"
                value={code}
                onChange={(event) => setCode(event.target.value)}
                placeholder="123456"
                required
              />
            </label>
          ) : null}

          <button type="submit">{codeSent ? 'Confirmar código' : 'Enviar código'}</button>
        </form>

        <div className="auth-footer">
          <span>
            {isExistingAccount ? 'Não tem uma conta?' : 'Já tem uma conta?'}
          </span>
          <button type="button" className="auth-link" onClick={() => setIsExistingAccount(!isExistingAccount)}>
            {isExistingAccount ? 'Cadastre-se aqui' : 'Entre aqui'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default Login;
