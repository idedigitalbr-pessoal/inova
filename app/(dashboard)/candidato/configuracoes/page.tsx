import { Key, User, Shield, CheckCircle2 } from "lucide-react";

export default function ConfiguracoesPage() {
  return (
    <div className="flex flex-col gap-6 h-full w-full max-w-4xl mx-auto">
      <header className="shrink-0 mb-2">
         <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Configurações da Conta</h1>
         <p className="text-slate-500 mt-1">Gerencie suas as credenciais de acesso e preferências pessoais.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
         <div className="md:col-span-1 space-y-2">
            <button className="w-full text-left px-4 py-3 bg-blue-50 text-blue-700 font-semibold rounded-lg flex items-center gap-3">
               <User size={18} /> Dados de Acesso
            </button>
            <button className="w-full text-left px-4 py-3 text-slate-600 hover:bg-slate-50 font-medium rounded-lg flex items-center gap-3 transition-colors">
               <Key size={18} /> Senha e Segurança
            </button>
            <button className="w-full text-left px-4 py-3 text-slate-600 hover:bg-slate-50 font-medium rounded-lg flex items-center gap-3 transition-colors">
               <Shield size={18} /> Privacidade
            </button>
         </div>

         <div className="md:col-span-2 space-y-6">
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
               <h2 className="text-lg font-bold text-slate-900 mb-6">Dados de Acesso</h2>
               
               <div className="space-y-5">
                  <div>
                     <label className="block text-sm font-medium text-slate-700 mb-1">CPF (Identificador Único)</label>
                     <input type="text" value="142.***.***-01" disabled className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-slate-500 font-mono text-sm cursor-not-allowed" />
                     <p className="text-xs text-slate-400 mt-1.5 flex items-center gap-1"><Shield size={12}/> O CPF não pode ser alterado após o cadastro.</p>
                  </div>
                  <div>
                     <label className="block text-sm font-medium text-slate-700 mb-1">E-mail Principal</label>
                     <input type="email" defaultValue="marcos.osantos@email.com" className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-600 outline-none transition-all text-sm text-slate-900" />
                  </div>
                  <div>
                     <label className="block text-sm font-medium text-slate-700 mb-1">Telefone (Recuperação de Conta)</label>
                     <input type="text" defaultValue="(11) 98765-4321" className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-600 outline-none transition-all text-sm text-slate-900" />
                  </div>
                  
                  <div className="pt-4 border-t border-slate-100 flex justify-end">
                     <button className="px-6 py-2.5 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors shadow-sm text-sm">
                        Salvar Alterações
                     </button>
                  </div>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
}
