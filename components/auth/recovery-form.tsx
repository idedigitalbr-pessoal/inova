'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { formatCPF, isValidCPFLength } from '@/lib/utils';
import { Loader2, CheckCircle2 } from 'lucide-react';

export function RecoveryForm() {
  const router = useRouter();
  const [cpf, setCpf] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleCpfChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCpf(formatCPF(e.target.value));
    if (error) setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!cpf) {
      setError('Por favor, informe o seu CPF.');
      return;
    }

    if (!isValidCPFLength(cpf)) {
      setError('CPF inválido. Certifique-se de digitar os 11 números.');
      return;
    }

    setIsLoading(true);

    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      setSuccess(true);
      
      // Auto redirect to reset password for prototype purpose
      setTimeout(() => {
         router.push('/redefinir-senha');
      }, 2000);
    }, 1000);
  };

  if (success) {
    return (
       <div className="text-center py-4">
          <div className="flex justify-center mb-4">
             <CheckCircle2 className="w-12 h-12 text-emerald-500" />
          </div>
          <h2 className="text-lg font-semibold text-slate-900 mb-2">Instruções enviadas!</h2>
          <p className="text-sm text-slate-500 mb-6">
             Enviamos um link de recuperação para o e-mail ou SMS cadastrado para este CPF.
          </p>
          <p className="text-xs text-slate-400">Redirecionando...</p>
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
        <label htmlFor="cpf" className="block text-sm font-medium text-slate-700 mb-1">CPF</label>
        <input
          type="text"
          id="cpf"
          value={cpf}
          onChange={handleCpfChange}
          maxLength={14}
          className="w-full px-4 py-2 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none transition-all font-mono text-sm placeholder:font-sans placeholder:text-slate-400"
          placeholder="000.000.000-00"
        />
        <p className="text-xs text-slate-500 mt-2">
           Digite o CPF vinculado à sua conta para receber as instruções de acesso.
        </p>
      </div>

      <div className="pt-2">
        <button
          type="submit"
          disabled={isLoading}
          className="w-full h-11 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center justify-center disabled:opacity-70 disabled:cursor-not-allowed mb-3"
        >
          {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Recuperar Acesso'}
        </button>
        <Link href="/login" className="block w-full text-center text-sm text-slate-600 hover:text-slate-900 font-medium py-2 transition-colors">
          Voltar para o Login
        </Link>
      </div>
    </form>
  );
}
