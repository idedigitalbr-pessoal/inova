import Link from "next/link";
import { Building2, UserCircle2 } from "lucide-react";
import { LoginForm } from "@/components/auth/login-form";

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 w-full px-4">
      <div className="max-w-md w-full bg-white rounded-xl shadow-lg border border-slate-100 overflow-hidden">
        <div className="p-8">
          <div className="flex justify-center mb-6">
            <div className="flex items-center gap-3">
              <svg viewBox="0 0 100 100" className="w-12 h-12 shrink-0">
                 <path d="M50 20C40 20 30 25 30 35C30 36 32 37 32 37C32 37 30 28 40 25C48 23 55 30 50 38C45 46 35 48 25 45C15 42 20 30 20 30C20 30 18 35 25 40C33 46 45 40 45 30C45 22 55 20 50 20Z" fill="#eab308" />
                 <path d="M70 40C75 30 70 20 60 20C55 20 50 25 50 25C50 25 58 20 65 25C72 30 70 42 63 48C56 54 45 52 42 45C39 38 45 30 45 30C45 30 40 38 45 45C50 52 60 52 65 45C70 38 70 40 70 40Z" fill="#f97316" />
                 <path d="M50 80C60 80 70 75 70 65C70 64 68 63 68 63C68 63 70 72 60 75C52 77 45 70 50 62C55 54 65 52 75 55C85 58 80 70 80 70C80 70 82 65 75 60C67 54 55 60 55 70C55 78 45 80 50 80Z" fill="#3b82f6" />
                 <circle cx="28" cy="25" r="5" fill="#eab308" />
                 <circle cx="72" cy="25" r="5" fill="#f97316" />
                 <circle cx="50" cy="85" r="5" fill="#3b82f6" />
              </svg>
              <div className="flex flex-col items-start translate-y-1">
                <span className="text-[10px] uppercase font-bold text-orange-500 tracking-[0.2em] leading-none mb-0.5">Instituto</span>
                <span className="text-2xl font-bold text-orange-500 tracking-tight leading-none">INOVA</span>
              </div>
            </div>
          </div>
          <h1 className="text-2xl font-semibold text-center text-slate-800 mb-2">Acesso ao Sistema</h1>
          <p className="text-slate-500 text-center mb-8 text-sm">Bem-vindo(a) ao INOVA</p>

          <LoginForm />
        </div>
        <div className="bg-slate-50 px-8 py-5 border-t border-slate-100">
          <p className="text-xs font-semibold text-slate-500 text-center mb-4 uppercase tracking-wider">Acesso Operacional</p>
          <div className="grid grid-cols-2 gap-3">
            <Link href="/empresa" className="flex items-center justify-center gap-2 text-sm bg-white border border-slate-200 py-2 rounded-md hover:bg-slate-50 transition-colors text-slate-700 font-medium">
              <Building2 size={16} className="text-slate-400" />
              Empresa
            </Link>
            <Link href="/backoffice" className="flex items-center justify-center gap-2 text-sm bg-white border border-slate-200 py-2 rounded-md hover:bg-slate-50 transition-colors text-slate-700 font-medium">
              <UserCircle2 size={16} className="text-slate-400" />
              Equipe
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
