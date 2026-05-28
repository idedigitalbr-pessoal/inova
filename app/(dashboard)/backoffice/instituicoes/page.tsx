"use client";

import { GraduationCap, Search, Plus, ExternalLink, Filter, MapPin, Building, Activity, TrendingUp, CheckCircle, Save, X, BookOpen, Users } from "lucide-react";
import React, { useEffect, useState, useMemo } from "react";
import Link from "next/link";
import { getInstitutions, Institution, getCandidates, addInstitution } from "@/lib/db";

export default function InstituicoesBackofficePage() {
  const [institutions, setInstitutions] = useState<Institution[]>([]);
  const [candidatesCount, setCandidatesCount] = useState(0);
  const [candidatesList, setCandidatesList] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const loadData = () => {
    setInstitutions(getInstitutions());
    const cands = getCandidates();
    setCandidatesCount(cands.length);
    setCandidatesList(cands);
  };

  useEffect(() => {
    setTimeout(loadData, 0);
    window.addEventListener('inova_db_updated', loadData);
    return () => window.removeEventListener('inova_db_updated', loadData);
  }, []);

  const handleCreate = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const newInst = {
      name: fd.get('name') as string,
      cnpj: fd.get('cnpj') as string,
      city: fd.get('city') as string,
      state: 'SP',
      representative: fd.get('representative') as string,
      courses: (fd.get('courses') as string).split(',').map(c => c.trim()).filter(Boolean),
      status: 'Ativo' as const
    };
    
    addInstitution(newInst);
    setIsModalOpen(false);
    setToast('Instituição cadastrada com sucesso!');
    setTimeout(() => setToast(null), 3000);
  };

  const filteredInstitutions = useMemo(() => {
    return institutions.filter(inst => {
      const match = !searchTerm || 
        inst.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
        inst.cnpj.includes(searchTerm);
      return match;
    });
  }, [institutions, searchTerm]);

  const totalCourses = useMemo(() => {
    return institutions.reduce((acc, inst) => acc + inst.courses.length, 0);
  }, [institutions]);

  return (
    <div className="flex flex-col w-full relative">
      {toast && (
        <div className="absolute bottom-6 right-6 z-50 bg-slate-900 text-white px-5 py-3 rounded-lg shadow-xl font-bold text-sm flex items-center gap-2 animate-in fade-in slide-in-from-bottom-5">
          <CheckCircle size={16} className="text-emerald-400" />
          {toast}
        </div>
      )}

      <header className="shrink-0 mb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Instituições de Ensino</h2>
          <p className="text-slate-500 text-sm mt-1">Gestão de escolas, colégios técnicos e universidades parceiras.</p>
        </div>
        <div className="flex items-center gap-2">
           <button onClick={() => setIsModalOpen(true)} className="flex items-center gap-2 bg-slate-900 text-white px-4 py-2 rounded-md text-sm font-semibold hover:bg-slate-800 transition-colors shadow-sm">
              <Plus size={16} /> Nova Instituição
           </button>
        </div>
      </header>

      {/* Indicators */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
         <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center border border-blue-100">
               <GraduationCap size={24} className="text-blue-600" />
            </div>
            <div>
               <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Instituições Cadastradas</p>
               <h3 className="text-2xl font-black text-slate-900 leading-none">{institutions.length}</h3>
            </div>
         </div>
         <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-purple-50 flex items-center justify-center border border-purple-100">
               <BookOpen size={24} className="text-purple-600" />
            </div>
            <div>
               <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Cursos Oferecidos</p>
               <h3 className="text-2xl font-black text-slate-900 leading-none">{totalCourses}</h3>
            </div>
         </div>
         <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center border border-emerald-100">
               <Users size={24} className="text-emerald-600" />
            </div>
            <div>
               <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Base de Alunos (Sistema)</p>
               <h3 className="text-2xl font-black text-slate-900 leading-none">{candidatesCount}</h3>
            </div>
         </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm shrink-0 mb-6 flex items-end gap-4">
         <div className="flex-1">
            <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Buscar Instituição</label>
            <div className="relative">
               <Search className="absolute left-3 top-2.5 text-slate-400" size={16} />
               <input 
                  type="text" 
                  value={searchTerm}
                  onChange={e => setSearchTerm(e.target.value)}
                  placeholder="Nome da Escola ou CNPJ..." 
                  className="w-full pl-9 pr-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-colors" 
               />
            </div>
         </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 pb-10">
         {filteredInstitutions.map((inst, idx) => (
            <div key={inst.id} className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-all flex flex-col group">
               <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-4">
                     <img src={`https://ui-avatars.com/api/?name=${encodeURIComponent(inst.name)}&background=random&color=fff&size=128&seed=${idx}`} alt={`Logo ${inst.name}`} className="w-14 h-14 rounded-xl shrink-0 object-cover border border-slate-200 bg-white shadow-sm" />
                     <div>
                        <h3 className="font-bold text-slate-900 group-hover:text-blue-600 transition-colors text-lg leading-tight mb-1">
                           {inst.name}
                        </h3>
                        <p className="text-xs text-slate-500 font-mono">CNPJ: {inst.cnpj}</p>
                     </div>
                  </div>
               </div>

               <div className="space-y-3 mb-6 flex-1 mt-2">
                  <div className="flex items-center gap-2 text-sm text-slate-700">
                     <GraduationCap size={16} className="text-slate-400"/> {inst.representative}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-slate-700">
                     <MapPin size={16} className="text-slate-400"/> <span className="truncate">{inst.city}, {inst.state}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-slate-700">
                     <Users size={16} className="text-slate-400"/> <span className="truncate">{candidatesList.filter(c => c.education?.some((edu: any) => edu.institutionId === inst.id || edu.institution === inst.name)).length} estudantes vinculados</span>
                  </div>
               </div>

               <div className="pt-4 border-t border-slate-100 flex items-center justify-between mt-auto">
                  <div className="flex flex-col gap-1.5">
                     {inst.status === 'Ativo' ? (
                        <span className="inline-flex w-fit items-center px-2 py-0.5 bg-emerald-50 text-emerald-700 text-[10px] font-bold rounded uppercase tracking-wider border border-emerald-100">Ativa</span>
                     ) : (
                        <span className="inline-flex w-fit items-center px-2 py-0.5 bg-amber-50 text-amber-700 text-[10px] font-bold rounded uppercase tracking-wider border border-amber-200">Pendente</span>
                     )}
                  </div>
                  
                  <Link href={`/backoffice/instituicoes/${inst.id}`} className="px-4 py-2 bg-white border border-slate-200 text-slate-700 font-bold text-xs rounded-lg hover:bg-slate-50 transition-colors shadow-sm flex items-center gap-2">
                     Abrir Ficha <ExternalLink size={14} />
                  </Link>
               </div>
            </div>
         ))}
         
         {filteredInstitutions.length === 0 && (
            <div className="col-span-1 md:col-span-2 xl:col-span-3 py-16 text-center bg-slate-50 border border-slate-200 rounded-xl border-dashed">
               <GraduationCap size={48} className="mx-auto text-slate-300 mb-4" />
               <p className="text-lg font-bold text-slate-700">Nenhuma instituição encontrada</p>
               <p className="text-sm text-slate-500 mt-1">Nenhuma instituição corresponde aos termos de busca.</p>
            </div>
         )}
      </div>

      {isModalOpen && (
         <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg overflow-hidden flex flex-col max-h-[90vh]">
               <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50">
                  <h3 className="font-bold text-slate-800 flex items-center gap-2"><Plus size={18} className="text-blue-600"/> Cadastrar Instituição</h3>
                  <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600 transition-colors p-1 hover:bg-slate-200 rounded-md"><X size={20} /></button>
               </div>
               
               <div className="p-6 overflow-y-auto">
                  <form id="newInstForm" onSubmit={handleCreate} className="space-y-4">
                     <div className="space-y-1">
                        <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Razão Social / Nome</label>
                        <input name="name" required type="text" className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent text-sm font-medium" />
                     </div>
                     <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1">
                           <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">CNPJ</label>
                           <input name="cnpj" required type="text" placeholder="00.000.000/0000-00" className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent text-sm font-mono" />
                        </div>
                        <div className="space-y-1">
                           <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Cidade</label>
                           <input name="city" required type="text" className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent text-sm font-medium" />
                        </div>
                     </div>
                     <div className="space-y-1">
                        <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Representante (Diretor/Coordenador)</label>
                        <input name="representative" required type="text" className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent text-sm font-medium" />
                     </div>
                     <div className="space-y-1">
                        <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Cursos Oferecidos (separados por vírgula)</label>
                        <textarea name="courses" required rows={3} placeholder="Ex: Informática, Administração, Logística" className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent text-sm font-medium resize-none"></textarea>
                     </div>
                  </form>
               </div>
               
               <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-end gap-3 mt-auto shrink-0">
                  <button onClick={() => setIsModalOpen(false)} type="button" className="px-4 py-2 text-sm font-bold text-slate-600 hover:text-slate-900 transition-colors">Cancelar</button>
                  <button form="newInstForm" type="submit" className="px-6 py-2 bg-blue-600 text-white text-sm font-bold rounded-lg hover:bg-blue-700 transition shadow-sm flex items-center gap-2">
                     <Save size={16} /> Salvar Cadastro
                  </button>
               </div>
            </div>
         </div>
      )}
    </div>
  );
}
