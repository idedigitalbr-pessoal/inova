'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Loader2, CheckCircle2 } from 'lucide-react';

export function ResetPasswordForm() {
  const router = useRouter();
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!password || !confirmPassword) {
      setError('Por favor, preencha todos os campos.');
      return;
    }

    if (password.length < 8) {
      setError('A senha deve ter pelo menos 8 caracteres.');
      return;
    }

    if (password !== confirmPassword) {
      setError('As senhas não coincidem. Tente novamente.');
      return;
    }

    setIsLoading(true);

    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      setSuccess(true);
      
      // Auto redirect to login
      setTimeout(() => {
         router.push('/login');
      }, 2500);
    }, 1000);
  };

  if (success) {
    return (
       <div className="text-center py-4">
          <div className="flex justify-center mb-4">
             <CheckCircle2 className="w-12 h-12 text-emerald-500" />
          </div>
          <h2 className="text-lg font-semibold text-slate-900 mb-2">Senha alterada com sucesso!</h2>
          <p className="text-sm text-slate-500 mb-6">
             Sua nova senha já está ativa para acesso ao sistema.
          </p>
          <p className="text-xs text-slate-400">Redirecionando para o login...</p>
       </div>
    );
  }

  return (
    <form className="space-y-5" onSubmit={handleSubmit}>
      {error && (
        <div className="bg-red-50 text-red-700 text-sm p-3 rounded-lg border border-red-100 flex items-start gap-2">
           <svg className="w-5 h-5 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
           </svg>
           <span>{error}</span>
        </div>
      )}

      <div>
         <label htmlFor="password" className="block text-sm font-medium text-slate-700 mb-1">Nova Senha</label>
         <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => {
               setPassword(e.target.value);
               if (error) setError('');
            }}
            className="w-full px-4 py-2 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none transition-all"
            placeholder="••••••••"
         />
      </div>

      <div>
         <label htmlFor="confirmPassword" className="block text-sm font-medium text-slate-700 mb-1">Confirmar Nova Senha</label>
         <input
            type="password"
            id="confirmPassword"
            value={confirmPassword}
            onChange={(e) => {
               setConfirmPassword(e.target.value);
               if (error) setError('');
            }}
            className="w-full px-4 py-2 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none transition-all"
            placeholder="••••••••"
         />
      </div>

      <div className="pt-2">
        <button
          type="submit"
          disabled={isLoading}
          className="w-full h-11 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center justify-center disabled:opacity-70 disabled:cursor-not-allowed mb-3"
        >
          {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Redefinir Senha'}
        </button>
      </div>
    </form>
  );
}
