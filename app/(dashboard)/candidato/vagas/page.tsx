'use client';

import { Search, MapPin, Briefcase, Filter, ArrowRight } from "lucide-react";
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { getVacancies, Vacancy, getApplications } from '@/lib/db';

export default function VagasPage() {
  const [vacancies, setVacancies] = useState<Vacancy[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [regionFilter, setRegionFilter] = useState('');
  const [selectedType, setSelectedType] = useState<string>('all');
  const [appliedVacancyIds, setAppliedVacancyIds] = useState<string[]>([]);

  useEffect(() => {
    const loadData = () => {
      setVacancies(getVacancies());
      
      // Determine what vacancies Marcos has already applied to
      const myCpf = "234.567.890-11";
      const apps = getApplications().filter(a => a.candidateCpf === myCpf);
      setAppliedVacancyIds(apps.map(a => a.vacancyId));
    };

    loadData();
    window.addEventListener('inova_db_updated', loadData);
    return () => {
      window.removeEventListener('inova_db_updated', loadData);
    };
  }, []);

  // Filter logic
  const filtered = vacancies.filter(v => {
    const matchesSearch = v.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          v.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          v.description.toLowerCase().includes(searchTerm.toLowerCase());
                          
    const matchesRegion = !regionFilter || 
                          v.city.toLowerCase().includes(regionFilter.toLowerCase()) ||
                          v.bairro.toLowerCase().includes(regionFilter.toLowerCase());
                          
    const matchesType = selectedType === 'all' || v.type === selectedType;

    return matchesSearch && matchesRegion && matchesType;
  });

  return (
    <div className="flex flex-col gap-6 h-full w-full max-w-5xl mx-auto">
      <header className="shrink-0 mb-2">
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Buscar Vagas</h1>
        <p className="text-slate-500 mt-1">Encontre as melhores oportunidades para o seu perfil e momento acadêmico.</p>
      </header>

      {/* Search Bar */}
      <div className="bg-white border border-slate-200 rounded-xl p-2 flex items-center shadow-sm shrink-0">
         <div className="flex-1 flex items-center px-4">
            <Search className="text-slate-400 mr-3" size={20} />
            <input 
              type="text" 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Cargo, empresa ou palavra-chave..." 
              className="w-full text-base border-none focus:ring-0 outline-none bg-transparent" 
            />
         </div>
         <div className="w-px h-8 bg-slate-200 mx-2 hidden sm:block"></div>
         <div className="flex-1 hidden sm:flex items-center px-4 border-l border-transparent">
            <MapPin className="text-slate-400 mr-3" size={20} />
            <input 
              type="text" 
              value={regionFilter}
              onChange={(e) => setRegionFilter(e.target.value)}
              placeholder="Cidade ou bairro..." 
              className="w-full text-base border-none focus:ring-0 outline-none bg-transparent" 
            />
         </div>
         <button className="bg-slate-900 text-white px-6 py-3 rounded-lg font-bold hover:bg-slate-800 transition-colors ml-2 hidden sm:block shadow-sm">
            Buscar
         </button>
      </div>

      <div className="flex gap-8 flex-1 items-start">
         {/* Filters sidebar */}
         <div className="hidden lg:block w-64 shrink-0 bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-slate-900">Filtros</h3>
              {(searchTerm || regionFilter || selectedType !== 'all') && (
                <button 
                  onClick={() => { setSearchTerm(''); setRegionFilter(''); setSelectedType('all'); }}
                  className="text-xs text-blue-600 hover:underline font-semibold"
                >
                  Limpar
                </button>
              )}
            </div>
            <div className="space-y-6">
               <div>
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Modalidade Operacional</p>
                  <div className="flex flex-col gap-2">
                     <label className="flex items-center gap-2.5 text-sm text-slate-700 font-medium cursor-pointer">
                        <input 
                          type="radio" 
                          name="typeFilter" 
                          checked={selectedType === 'all'} 
                          onChange={() => setSelectedType('all')} 
                          className="text-blue-600 focus:ring-blue-500 w-4 h-4 border-slate-300" 
                        />
                        <span>Todas as vagas</span>
                     </label>
                     <label className="flex items-center gap-2.5 text-sm text-slate-700 font-medium cursor-pointer">
                        <input 
                          type="radio" 
                          name="typeFilter" 
                          checked={selectedType === 'aprendiz'} 
                          onChange={() => setSelectedType('aprendiz')} 
                          className="text-blue-600 focus:ring-blue-500 w-4 h-4 border-slate-300" 
                        />
                        <span>Jovem Aprendiz</span>
                     </label>
                     <label className="flex items-center gap-2.5 text-sm text-slate-700 font-medium cursor-pointer">
                        <input 
                          type="radio" 
                          name="typeFilter" 
                          checked={selectedType === 'estagio'} 
                          onChange={() => setSelectedType('estagio')} 
                          className="text-blue-600 focus:ring-blue-500 w-4 h-4 border-slate-300" 
                        />
                        <span>Estágio de Ensino</span>
                     </label>
                  </div>
               </div>
            </div>
         </div>

         {/* Job List */}
         <div className="flex-1 space-y-4">
            <div className="flex items-center justify-between mb-2">
               <p className="text-sm text-slate-500">
                 Mostrando <strong>{filtered.length} vagas</strong> encontradas
               </p>
            </div>

            {filtered.length > 0 ? (
               filtered.map((v) => {
                 const applied = appliedVacancyIds.includes(v.id);
                 return (
                   <Link 
                     key={v.id}
                     href={`/candidato/vagas/${v.id}`} 
                     className="block bg-white rounded-xl border border-slate-200 shadow-sm p-6 hover:shadow-md hover:border-blue-300 transition-all group relative overflow-hidden"
                   >
                     {v.urgency && (
                       <div className="absolute top-0 right-0 h-2 w-32 bg-amber-500" title="Urgente"></div>
                     )}
                     <div className="flex flex-col md:flex-row justify-between gap-4">
                        <div>
                           <div className="flex items-center gap-2 mb-2.5">
                             <span className={`inline-block px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-md ${
                               v.type === 'estagio' ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' : 'bg-blue-50 text-blue-700 border border-blue-100'
                             }`}>
                              {v.type === 'estagio' ? 'Estágio' : 'Jovem Aprendiz'}
                             </span>
                             {applied && (
                               <span className="px-2 py-0.5 bg-slate-100 text-slate-700 border border-slate-200 text-[10px] rounded font-bold uppercase">
                                 Candidatura Enviada
                               </span>
                             )}
                           </div>
                           <h3 className="font-bold text-lg text-slate-900 group-hover:text-blue-700 transition-colors">
                             {v.title}
                           </h3>
                           <p className="text-slate-600 font-medium mt-1">{v.companyName}</p>
                           
                           <div className="flex flex-wrap items-center gap-4 mt-4 text-xs text-slate-500 font-medium">
                              <span className="flex items-center gap-1.5"><MapPin size={15} /> {v.city}, {v.state} - {v.bairro}</span>
                              <span className="flex items-center gap-1.5"><Briefcase size={15} /> {v.workload || '6h Diárias'}</span>
                              {v.salary && <span className="font-semibold text-slate-700 bg-slate-100 px-1.5 py-0.5 rounded">{v.salary}</span>}
                           </div>
                        </div>
                        <div className="shrink-0 flex md:flex-col items-end justify-between text-xs font-semibold text-slate-400 mt-2 md:mt-0">
                           <span>{v.createdDaysAgo === 0 ? 'Publicada hoje' : `Há ${v.createdDaysAgo} dias`}</span>
                           <span className="text-blue-600 mt-2 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                             Saber mais <ArrowRight size={14} />
                           </span>
                        </div>
                     </div>
                   </Link>
                 );
               })
            ) : (
               <div className="bg-white rounded-xl border border-slate-200 p-12 text-center shadow-xs">
                  <Briefcase className="mx-auto text-slate-300 mb-3" size={40} />
                  <p className="text-slate-700 font-bold text-base">Nenhuma vaga atende aos filtros</p>
                  <p className="text-slate-500 text-sm mt-1">Tente pesquisar por outros termos ou limpe os filtros rápidos.</p>
               </div>
            )}
         </div>
      </div>
    </div>
  );
}
