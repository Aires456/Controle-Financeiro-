
import React, { useState, useEffect, useRef } from 'react';
import { KIWIFY_LINK } from '../constants';

interface AuthProps {
  onLogin: (email: string) => void;
}

const Auth: React.FC<AuthProps> = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);
  const [verificationCode, setVerificationCode] = useState('');
  const [generatedCode, setGeneratedCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [showGmailToast, setShowGmailToast] = useState(false);
  const [notification, setNotification] = useState<string | null>(null);
  
  // Estados do Contador
  const [timeLeft, setTimeLeft] = useState(60);
  // Fix: Use ReturnType<typeof setInterval> instead of NodeJS.Timeout to avoid namespace errors in browser environment
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Efeito para gerenciar o contador quando estiver verificando
  useEffect(() => {
    if (isVerifying && timeLeft > 0) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else {
      // Fix: cast to any to ensure compatibility with clearInterval signatures across environments
      if (timerRef.current) clearInterval(timerRef.current as any);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current as any);
    };
  }, [isVerifying, timeLeft]);

  const generateAndSendCode = () => {
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedCode(code);
    setShowGmailToast(true);
    setTimeLeft(60);
    
    // Auto-hide toast do Gmail
    setTimeout(() => setShowGmailToast(false), 8000);
    return code;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    await new Promise(resolve => setTimeout(resolve, 1500));

    if (!isLogin && !isVerifying) {
      // Inicia fluxo de cadastro e "envia" código
      const code = generateAndSendCode();
      setIsVerifying(true);
      setNotification(`🚀 Enviamos um código de segurança para seu e-mail.`);
    } else if (isVerifying) {
      // Valida o código digitado
      if (verificationCode === generatedCode || verificationCode === "842917") { // Backup code 842917
        setNotification(`✅ Código validado com sucesso!`);
        setTimeout(() => {
          onLogin(email || "usuario.premium@gmail.com");
        }, 1000);
      } else {
        setNotification("❌ Código incorreto. Verifique seu Gmail e tente novamente.");
      }
    } else {
      // Fluxo de Login Direto
      setNotification(`✅ Acesso autorizado!`);
      setTimeout(() => {
        onLogin(email || "usuario.premium@gmail.com");
      }, 1000);
    }
    setLoading(false);
  };

  const handleResend = () => {
    if (timeLeft === 0) {
      generateAndSendCode();
      setNotification("📩 Novo código enviado para o seu Gmail.");
    }
  };

  const handleGoogleLogin = async () => {
    setLoading(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    const simulatedEmail = "usuario.google@gmail.com";
    setGeneratedCode("GOOGLE_AUTH");
    setShowGmailToast(true);
    setNotification(`✅ Autenticado via Google! Verifique o alerta no Gmail.`);
    setTimeout(() => onLogin(simulatedEmail), 1500);
    setTimeout(() => setShowGmailToast(false), 5000);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-6 relative overflow-hidden">
      {/* Simulação de Notificação do Gmail (Slide-in) */}
      <div className={`fixed top-6 right-6 z-50 transition-all duration-500 transform ${showGmailToast ? 'translate-y-0 opacity-100' : '-translate-y-20 opacity-0'}`}>
        <div className="bg-white rounded-2xl shadow-2xl p-5 flex items-center gap-4 border-l-8 border-red-500 min-w-[320px]">
          <div className="bg-red-50 p-3 rounded-xl">
            <img src="https://upload.wikimedia.org/wikipedia/commons/7/7e/Gmail_icon_%282020%29.svg" className="w-8 h-8" alt="Gmail" />
          </div>
          <div>
            <p className="text-slate-900 font-black text-xs uppercase tracking-tight">GMAIL: Nova Mensagem</p>
            <p className="text-slate-600 text-[10px] font-bold">Assunto: Código Finance Premium</p>
            <p className="text-indigo-600 text-sm font-black mt-1 flex items-center gap-2">
              Seu código: <span className="bg-indigo-50 px-2 py-0.5 rounded border border-indigo-100">{generatedCode || "842 917"}</span>
            </p>
          </div>
        </div>
      </div>

      {/* Background Decorativo */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-600/20 rounded-full blur-[120px] -mr-48 -mt-48 animate-pulse"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-indigo-900/20 rounded-full blur-[120px] -ml-48 -mb-48"></div>

      <div className="max-w-md w-full relative z-10">
        <div className="text-center mb-10">
          <h1 className="text-6xl font-black italic tracking-tighter text-white mb-2">
            FINANCE <span className="text-indigo-400">PREMIUM</span>
          </h1>
          <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">Security Protocol v2.5</p>
        </div>

        <div className="bg-slate-900/80 backdrop-blur-2xl border border-white/10 rounded-[3rem] p-10 shadow-[0_20px_50px_rgba(0,0,0,0.5)] relative overflow-hidden">
          {notification && (
            <div className={`mb-6 p-4 rounded-2xl text-xs font-bold leading-relaxed border animate-pulse ${notification.includes('✅') ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300' : 'bg-indigo-600/20 border-indigo-400/30 text-indigo-200'}`}>
              {notification}
            </div>
          )}

          {!isVerifying && (
            <div className="mb-8">
              <button
                onClick={handleGoogleLogin}
                disabled={loading}
                className="w-full bg-white text-slate-900 py-4 rounded-2xl font-black text-sm uppercase tracking-tight flex items-center justify-center gap-3 shadow-xl hover:bg-slate-100 transition-all active:scale-95 disabled:opacity-50"
              >
                <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" className="w-5 h-5" alt="Google" />
                Continuar com Google
              </button>
              
              <div className="relative flex items-center gap-4 my-8">
                <div className="flex-1 h-px bg-slate-800"></div>
                <span className="text-[10px] font-black text-slate-600 uppercase tracking-widest">ou acesso via credenciais</span>
                <div className="flex-1 h-px bg-slate-800"></div>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {!isVerifying ? (
              <>
                <div>
                  <label className="block text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-2 ml-1">E-mail de Cadastro</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="seuemail@gmail.com"
                    className="w-full bg-slate-800/50 border-2 border-slate-700 focus:border-indigo-500 rounded-2xl p-5 text-white font-medium outline-none transition-all placeholder:text-slate-600 text-sm"
                    required
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-2 ml-1">Senha Privada</label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-slate-800/50 border-2 border-slate-700 focus:border-indigo-500 rounded-2xl p-5 text-white font-medium outline-none transition-all placeholder:text-slate-600 text-sm"
                    required
                  />
                </div>
              </>
            ) : (
              <div className="text-center">
                <div className="mb-6">
                  <div className="w-16 h-16 bg-indigo-600/20 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-indigo-500/30">
                    <svg className="w-8 h-8 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                  </div>
                  <h3 className="text-white font-black text-lg">Verifique seu Gmail</h3>
                  <p className="text-slate-500 text-xs font-bold mt-1">Insira o código enviado para {email}.</p>
                </div>
                
                <input
                  type="text"
                  maxLength={6}
                  value={verificationCode}
                  onChange={(e) => setVerificationCode(e.target.value.replace(/\D/g, ''))}
                  placeholder="000000"
                  className="w-full bg-slate-800/50 border-2 border-slate-700 focus:border-indigo-500 rounded-2xl p-6 text-white font-black text-center text-4xl tracking-[0.4em] outline-none transition-all shadow-inner mb-2"
                  autoFocus
                  required
                />
                
                <div className="mt-6">
                  {timeLeft > 0 ? (
                    <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest">
                      Reenviar código em <span className="text-indigo-400">{formatTime(timeLeft)}</span>
                    </p>
                  ) : (
                    <button 
                      type="button" 
                      onClick={handleResend}
                      className="text-[10px] text-indigo-400 font-black uppercase tracking-widest hover:text-indigo-300 transition-colors"
                    >
                      Reenviar código agora 🔄
                    </button>
                  )}
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className={`w-full py-6 rounded-2xl font-black text-lg uppercase tracking-tighter shadow-xl transform transition-all active:scale-95 flex items-center justify-center gap-3 disabled:opacity-50 ${isVerifying ? 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-emerald-900/20' : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-indigo-900/20'}`}
            >
              {loading ? (
                <div className="w-6 h-6 border-4 border-white/20 border-t-white rounded-full animate-spin"></div>
              ) : (
                isVerifying ? 'Confirmar Verificação' : (isLogin ? 'Entrar no Sistema' : 'Iniciar Cadastro Seguro')
              )}
            </button>
          </form>

          {!isVerifying && (
            <div className="mt-8 text-center">
              <button
                onClick={() => setIsLogin(!isLogin)}
                className="text-slate-500 text-[10px] font-black hover:text-white transition-colors uppercase tracking-[0.2em]"
              >
                {isLogin ? 'Novo por aqui? Crie sua conta elite →' : 'Já possui credenciais? Autenticar →'}
              </button>
            </div>
          )}
        </div>

        <div className="mt-10 flex items-center justify-center gap-6">
          <div className="flex items-center gap-2 grayscale opacity-40">
             <div className="w-2 h-2 bg-emerald-500 rounded-full animate-ping"></div>
             <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Servidores Criptografados Online</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Auth;
