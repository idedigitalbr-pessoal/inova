'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { formatCPF, isValidCPFLength } from '@/lib/utils';
import { Loader2 } from 'lucide-react';

export function LoginForm() {
  const router = useRouter();
  const [cpf, setCpf] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleCpfChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCpf(formatCPF(e.target.value));
    if (error) setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!cpf || !password) {
      setError('Preencha os campos de CPF e senha.');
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
      // For this prototype, any valid length CPF logs in
      if (cpf.startsWith('000')) {
         setError('Credenciais inválidas. Verifique seu CPF e senha.');
         return;
      }
      router.push('/candidato');
    }, 800);
  };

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
      </div>
      <div>
        <div className="flex items-center justify-between mb-1">
          <label htmlFor="password" className="block text-sm font-medium text-slate-700">Senha</label>
          <Link href="/recuperar-senha" className="text-sm text-blue-600 hover:text-blue-800 font-medium transition-colors">Esqueci a senha</Link>
        </div>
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
      <button
        type="submit"
        disabled={isLoading}
        className="w-full h-11 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors mt-2 flex items-center justify-center disabled:opacity-70 disabled:cursor-not-allowed"
      >
        {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Entrar'}
      </button>
    </form>
  );
}
