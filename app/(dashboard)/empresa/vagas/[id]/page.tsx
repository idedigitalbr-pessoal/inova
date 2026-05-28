import { ChevronLeft, MapPin, Calendar, Clock, DollarSign, FileText, CheckCircle2, User, ChevronRight, Mail, Phone, Download, BookOpen } from "lucide-react";
import Link from 'next/link';
import React from 'react';
import { StatusBadge } from "@/components/ui/status-badge";

export default function EmpresaVagaDetalhePage() {
  return (
    <div className="flex flex-col h-full w-full max-w-5xl mx-auto">
      <div className="shrink-0 mb-4">
        <Link href="/empresa/vagas" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-blue-600 transition-colors mb-4">
          <ChevronLeft size={16} /> Voltar para Minhas Vagas
        </Link>
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-3 mb-2">
               <span className="inline-flex items-center px-2.5 py-1 bg-blue-100 text-blue-700 text-xs font-bold rounded uppercase tracking-wider">
                  Jovem Aprendiz
               </span>
               <StatusBadge variant="success" dot>Aberta</StatusBadge>
               <span className="text-sm font-mono font-bold text-slate-400 ml-2">VAGA #842</span>
            </div>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">Assistente Administrativo</h2>
            <div className="flex items-center gap-4 mt-3 text-sm font-medium text-slate-500">
               <span className="flex items-center gap-1.5"><MapPin size={16} className="text-slate-400"/> Híbrido (São Paulo - SP)</span>
               <span className="flex items-center gap-1.5"><Calendar size={16} className="text-slate-400"/> Criada em 15/10/2023</span>
               <span className="flex items-center gap-1.5"><Clock size={16} className="text-slate-400"/> 6h diárias (Manhã)</span>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
             <button className="bg-white border border-slate-300 text-slate-700 px-4 py-2 rounded-md text-sm font-semibold hover:bg-slate-50 transition-colors shadow-sm">
                Editar Vaga
             </button>
             <button className="bg-slate-900 text-white px-4 py-2 rounded-md text-sm font-semibold hover:bg-slate-800 transition-colors shadow-sm">
                Pausar Captação
             </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-1 min-h-0 overflow-auto pb-6">
        <div className="lg:col-span-2 flex flex-col gap-6">
           <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-6">
              <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-4 mb-4 flex items-center gap-2"><FileText size={18} className="text-slate-400" /> Detalhes da Posição</h3>
              
              <div className="space-y-6">
                 <div>
                    <h4 className="text-[11px] uppercase font-bold tracking-widest text-slate-400 mb-2">Descrição e Atividades</h4>
                    <p className="text-sm text-slate-700 leading-relaxed">
                       O Jovem Aprendiz irá auxiliar nas rotinas administrativas do departamento de recursos humanos, prestando suporte no atendimento telefônico, organização de arquivos, preenchimento de planilhas de controle e recebimento de documentos.
                       <br/><br/>
                       Buscamos um perfil proativo, organizado e com vontade de aprender sobre as rotinas corporativas de uma empresa de tecnologia.
                    </p>
                 </div>
                 
                 <div className="grid grid-cols-2 gap-6 p-4 bg-slate-50 rounded-lg border border-slate-100">
                    <div>
                       <h4 className="text-[11px] uppercase font-bold tracking-widest text-slate-400 mb-1">Bolsa Auxílio</h4>
                       <p className="text-[15px] font-bold text-slate-900 flex items-center gap-1.5"><DollarSign size={16} className="text-emerald-600"/> R$ 900,00 / mês</p>
                    </div>
                    <div>
                       <h4 className="text-[11px] uppercase font-bold tracking-widest text-slate-400 mb-1">Benefícios</h4>
                       <p className="text-sm font-medium text-slate-700">VT, VA (R$ 400), Seguro de Vida, Convênio Academia</p>
                    </div>
                    <div>
                       <h4 className="text-[11px] uppercase font-bold tracking-widest text-slate-400 mb-1">Cursos Elegíveis</h4>
                       <p className="text-sm font-medium text-slate-700">Ensino Médio, Técnico em Administração</p>
                    </div>
                    <div>
                       <h4 className="text-[11px] uppercase font-bold tracking-widest text-slate-400 mb-1">Faixa Etária Prioritária</h4>
                       <p className="text-sm font-medium text-slate-700">16 a 18 anos</p>
                    </div>
                 </div>
              </div>
           </div>

           <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden flex flex-col">
              <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                 <h3 className="font-bold text-slate-800 flex items-center gap-2"><User size={18} className="text-slate-400"/> Candidatos Encaminhados (4)</h3>
                 <div className="flex gap-2">
                    <button className="text-xs font-semibold text-blue-600 hover:text-blue-800 transition-colors uppercase tracking-wider">Ver Todos em Lista</button>
                 </div>
              </div>
              <div className="divide-y divide-slate-100">
                 {[
                   { name: 'Ricardo Santos', age: 17, course: 'Ensino Médio', match: 95, status: 'Análise RH' },
                   { name: 'Caio Medeiros', age: 16, course: 'Ensino Médio', match: 88, status: 'Entrevista Marcada' },
                 ].map((cand, i) => (
                    <div key={i} className="p-5 hover:bg-slate-50 transition-colors flex items-center justify-between group">
                       <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center text-slate-500 font-bold">
                             {cand.name.split(' ').map(n => n[0]).join('')}
                          </div>
                          <div>
                             <h4 className="font-bold text-slate-900 text-sm group-hover:text-blue-700 transition-colors">{cand.name}</h4>
                             <div className="text-xs text-slate-500 mt-0.5">{cand.age} anos • {cand.course}</div>
                          </div>
                       </div>
                       <div className="flex items-center gap-6">
                          <div className="text-right">
                             <div className="text-xs font-bold text-emerald-600">{cand.match}% Match</div>
                             <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mt-0.5">{cand.status}</div>
                          </div>
                          <button className="w-8 h-8 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center hover:bg-blue-100 hover:text-blue-700 transition-colors">
                             <ChevronRight size={16} />
                          </button>
                       </div>
                    </div>
                 ))}
                 <div className="p-5 text-center bg-slate-50 text-xs font-semibold text-slate-500 uppercase tracking-widest border-t border-slate-100">
                    + 2 candidatos na fila da triagem INOVA
                 </div>
              </div>
           </div>
        </div>

        <div className="flex flex-col gap-6">
           {/* Painel de Status */}
           <div className="bg-slate-900 rounded-xl p-5 shadow-sm text-white">
              <h3 className="text-sm font-bold text-blue-400 mb-4 pb-4 border-b border-slate-800">Progresso do Recrutamento</h3>
              
              <div className="space-y-6 relative before:absolute before:inset-0 before:ml-2.5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-700 before:to-transparent">
                 {/* Step 1 */}
                 <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                    <div className="flex items-center justify-center w-5 h-5 rounded-full border-2 border-slate-900 bg-emerald-500 text-white shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow shadow-emerald-500/50 relative z-10">
                       <CheckCircle2 size={12} />
                    </div>
                    <div className="w-[calc(100%-2.5rem)] md:w-[calc(50%-1.5rem)] text-right md:text-right group-odd:text-left bg-slate-800/50 p-2 rounded">
                       <h4 className="text-[11px] font-bold uppercase tracking-wider text-white">Vaga Aprovada</h4>
                       <p className="text-[10px] text-slate-400 mt-0.5">15/10/2023</p>
                    </div>
                 </div>
                 {/* Step 2 */}
                 <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                    <div className="flex items-center justify-center w-5 h-5 rounded-full border-2 border-slate-900 bg-emerald-500 text-white shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow shadow-emerald-500/50 relative z-10">
                       <CheckCircle2 size={12} />
                    </div>
                    <div className="w-[calc(100%-2.5rem)] md:w-[calc(50%-1.5rem)] text-left md:text-right group-odd:text-left bg-slate-800/50 p-2 rounded">
                       <h4 className="text-[11px] font-bold uppercase tracking-wider text-white">Triagem INOVA</h4>
                       <p className="text-[10px] text-slate-400 mt-0.5">2 encaminhados hoje</p>
                    </div>
                 </div>
                 {/* Step 3 */}
                 <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
                    <div className="flex items-center justify-center w-5 h-5 rounded-full border-2 border-slate-900 bg-blue-500 text-slate-900 shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 relative z-10">
                       <div className="w-1.5 h-1.5 rounded-full bg-white"></div>
                    </div>
                    <div className="w-[calc(100%-2.5rem)] md:w-[calc(50%-1.5rem)] text-right md:text-right group-odd:text-left p-2 rounded">
                       <h4 className="text-[11px] font-bold uppercase tracking-wider text-blue-400">Entrevistas Refinadas</h4>
                       <p className="text-[10px] text-slate-500 mt-0.5">Esperando Agendamento</p>
                    </div>
                 </div>
                 {/* Step 4 */}
                 <div className="relative opacity-40 flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
                    <div className="flex items-center justify-center w-5 h-5 rounded-full border-2 border-slate-900 bg-slate-700 shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 relative z-10">
                    </div>
                    <div className="w-[calc(100%-2.5rem)] md:w-[calc(50%-1.5rem)] text-left md:text-right group-odd:text-left p-2 rounded">
                       <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Contratação</h4>
                    </div>
                 </div>
              </div>
           </div>
           
           <div className="bg-white border text-center border-slate-200 rounded-xl shadow-sm p-6 items-center flex flex-col justify-center">
              <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 mb-3">
                 <Phone size={20} />
              </div>
              <h3 className="font-bold text-sm text-slate-900">Precisa de suporte com esta vaga?</h3>
              <p className="text-xs text-slate-500 mt-1 mb-4 leading-relaxed">Nossa equipe de triagem pode ajudar a refinar os filtros se os candidatos não estiverem alinhados.</p>
              <button className="w-full py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold uppercase tracking-wider rounded transition-colors">Falar com o Analista INOVA</button>
           </div>
        </div>
      </div>
    </div>
  );
}
