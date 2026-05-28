'use client';

import { 
  MapPin, 
  Building, 
  Calendar, 
  Briefcase, 
  ChevronRight, 
  AlertCircle, 
  FileSignature, 
  CheckCircle2, 
  X, 
  DollarSign, 
  Clock, 
  Info,
  ExternalLink
} from "lucide-react";
import Link from 'next/link';
import React, { useEffect, useState } from 'react';
import { 
  getApplications, 
  getVacancyById, 
  getContracts, 
  signContract, 
  Application, 
  Vacancy, 
  Contract 
} from '@/lib/db';

interface RichApplication extends Application {
  vacancy?: Vacancy;
}

export default function MinhasCandidaturasPage() {
  const [activeTab, setActiveTab] = useState<'actives' | 'history' | 'contracts'>('actives');
  
  const myCpf = "234.567.890-11";

  const [apps, setApps] = useState<RichApplication[]>(() => {
    if (typeof window === 'undefined') return [];
    const userApps = getApplications().filter(a => a.candidateCpf === myCpf);
    return userApps.map(a => ({
      ...a,
      vacancy: getVacancyById(a.vacancyId)
    })) as RichApplication[];
  });

  const [contracts, setContracts] = useState<Contract[]>(() => {
    if (typeof window === 'undefined') return [];
    return getContracts().filter(c => c.candidateCpf === myCpf);
  });

  const [selectedContract, setSelectedContract] = useState<Contract | null>(null);
  const [signingPassword, setSigningPassword] = useState('');
  const [signingError, setSigningError] = useState('');
  const [signingSuccess, setSigningSuccess] = useState(false);

  const loadAllData = () => {
    // 1. Load Applications
    const userApps = getApplications().filter(a => a.candidateCpf === myCpf);
    const enrichedApps = userApps.map(a => ({
      ...a,
      vacancy: getVacancyById(a.vacancyId)
    }));
    setApps(enrichedApps as any);

    // 2. Load Contracts
    const userContracts = getContracts().filter(c => c.candidateCpf === myCpf);
    setContracts(userContracts);
  };

  useEffect(() => {
    window.addEventListener('inova_db_updated', loadAllData);
    return () => {
      window.removeEventListener('inova_db_updated', loadAllData);
    };
  }, []);

  // Filter application sets
  const activeApps = apps.filter(a => a.status !== 'Contratado');
  const historyApps = apps.filter(a => a.status === 'Contratado');

  const visibleApps = activeTab === 'actives' ? activeApps : historyApps;

  const getStatusStyle = (status: Application['status']) => {
    switch (status) {
      case 'Inscrito':
        return 'bg-blue-50 text-blue-700 border border-blue-100';
      case 'Em Triagem':
        return 'bg-indigo-50 text-indigo-700 border border-indigo-100';
      case 'Pré-selecionado':
        return 'bg-amber-50 text-amber-700 border border-amber-100';
      case 'Encaminhado':
        return 'bg-purple-50 text-purple-700 border border-purple-100';
      case 'Vinculado':
        return 'bg-rose-50 text-rose-700 border border-rose-100 animate-pulse';
      case 'Contratado':
        return 'bg-emerald-50 text-emerald-700 border border-emerald-100';
      default:
        return 'bg-slate-50 text-slate-700 border border-slate-100';
    }
  };

  // Sign simulation handler
  const handleSignContract = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedContract) return;

    try {
      setSigningError('');
      // Execute Candidate Signature
      const updated = signContract(selectedContract.id, 'candidate');
      if (updated) {
        setSigningSuccess(true);
        setTimeout(() => {
          setSigningSuccess(false);
          setSelectedContract(null);
          loadAllData();
        }, 1500);
      }
    } catch (err) {
      setSigningError('Erro ao assinar o termo eletronicamente.');
    }
  };

  const getContractStatusBadge = (status: Contract['status']) => {
    switch (status) {
      case 'Aguardando Assinaturas':
        return (
          <span className="inline-flex items-center px-2 py-0.5 bg-amber-50 text-amber-700 text-[10px] font-bold rounded uppercase tracking-wider border border-amber-200">
            Aguardando Assinaturas
          </span>
        );
      case 'Ativo':
        return (
          <span className="inline-flex items-center px-2 py-0.5 bg-emerald-50 text-emerald-700 text-[10px] font-bold rounded uppercase tracking-wider border border-emerald-100">
            ✓ Ativo e Registrado
          </span>
        );
      case 'Encerrado':
        return (
          <span className="inline-flex items-center px-2 py-0.5 bg-slate-150 text-slate-600 text-[10px] font-bold rounded uppercase tracking-wider border border-slate-200">
            Encerrado
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <div className="flex flex-col gap-6 h-full w-full max-w-5xl mx-auto">
      <header className="shrink-0 mb-2">
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Painel de Documentos e Vagas</h1>
        <p className="text-slate-500 mt-1">Acompanhe real-time o andamento de vagas, triagens e assine termos de compromisso (TCE) digitais.</p>
      </header>

      {/* Tabs */}
      <div className="flex border-b border-slate-200 gap-1 overflow-x-auto whitespace-nowrap">
         <button 
           onClick={() => setActiveTab('actives')}
           className={`px-5 py-3 text-sm font-bold transition-all ${
             activeTab === 'actives' 
               ? 'text-blue-600 border-b-2 border-blue-600' 
               : 'text-slate-500 hover:text-slate-700'
           }`}
         >
            Processos Ativos ({activeApps.length})
         </button>
         <button 
           onClick={() => setActiveTab('history')}
           className={`px-5 py-3 text-sm font-bold transition-all ${
             activeTab === 'history' 
               ? 'text-blue-600 border-b-2 border-blue-600' 
               : 'text-slate-500 hover:text-slate-700'
           }`}
         >
            Histórico ({historyApps.length})
         </button>
         <button 
           onClick={() => setActiveTab('contracts')}
           className={`px-5 py-3 text-sm font-bold transition-all flex items-center gap-1.5 ${
             activeTab === 'contracts' 
               ? 'text-blue-600 border-b-2 border-blue-600' 
               : 'text-slate-500 hover:text-slate-700'
           }`}
         >
            <FileSignature size={15} /> Termos e TCEs ({contracts.length})
         </button>
      </div>

      <div className="flex-1 space-y-4">
        {activeTab !== 'contracts' ? (
          // Applications View
          visibleApps.length > 0 ? (
             visibleApps.map((app, index) => {
               const v = app.vacancy;
               if (!v) return null;
               return (
                 <Link 
                   key={index}
                   href={`/candidato/vagas/${v.id}`} 
                   className="block bg-white rounded-xl border border-slate-200 shadow-sm p-6 hover:shadow-md hover:border-blue-300 transition-all group"
                 >
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                       <div className="flex items-start gap-4">
                          <div className="w-12 h-12 bg-slate-50 rounded-lg flex items-center justify-center border border-slate-200 shrink-0">
                             <Building className="text-slate-400" size={24} />
                          </div>
                          <div>
                             <h3 className="font-bold text-base text-slate-900 group-hover:text-blue-700 transition-colors">
                               {v.title}
                             </h3>
                             <p className="text-slate-600 font-medium text-sm mt-0.5">{v.companyName}</p>
                             <div className="flex flex-wrap items-center gap-4 mt-3 text-xs text-slate-500 font-medium">
                                <span className="flex items-center gap-1.5"><MapPin size={15} /> {v.city}, {v.state}</span>
                                <span className="flex items-center gap-1.5"><Briefcase size={15} /> {v.type === 'estagio' ? 'Estágio' : 'Jovem Aprendiz'}</span>
                             </div>
                          </div>
                       </div>
                       <div className="shrink-0 flex flex-col md:items-end justify-between items-start pt-4 md:pt-0 mt-4 md:mt-0 border-t md:border-t-0 border-slate-100">
                          <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider mb-2 ${getStatusStyle(app.status)}`}>
                             {app.status}
                          </span>
                          {app.internalStatus && (
                            <p className="text-slate-500 text-xs font-semibold mb-2 bg-slate-50 border border-slate-100 px-2 py-0.5 rounded">
                              Etapa: {app.internalStatus}
                            </p>
                          )}
                          <p className="text-xs text-slate-400 flex items-center gap-1 font-medium">
                             <Calendar size={13} /> Inscrito em: {app.date}
                          </p>
                       </div>
                    </div>
                 </Link>
               );
             })
          ) : (
             <div className="bg-white rounded-xl border border-slate-200 p-12 text-center shadow-xs">
                <AlertCircle className="mx-auto text-slate-300 mb-3" size={40} />
                <p className="text-slate-700 font-bold">Nenhum processo nesta aba</p>
                <p className="text-slate-500 text-sm mt-1">Navegue pelas vagas disponíveis e candidate-se!</p>
                <Link href="/candidato/vagas" className="inline-flex items-center gap-1.5 mt-4 text-blue-600 font-semibold hover:underline text-sm">
                   Explorar vagas disponíveis <ChevronRight size={14} />
                </Link>
             </div>
          )
        ) : (
          // Contracts View
          contracts.length > 0 ? (
            <div className="grid grid-cols-1 gap-4">
              {contracts.map((c) => (
                <div key={c.id} className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div className="space-y-3 flex-1">
                    <div className="flex items-center gap-2.5 flex-wrap">
                      <span className="font-mono text-slate-700 font-bold text-sm bg-slate-100 px-2 py-0.5 rounded border border-slate-200">
                        {c.id}
                      </span>
                      {getContractStatusBadge(c.status)}
                      <span className="text-xs text-slate-400 font-medium">Emitido em: {c.startDate}</span>
                    </div>

                    <div className="space-y-1">
                      <h3 className="font-bold text-slate-900 text-base">
                        {c.type === 'TCE' ? 'Termo de Compromisso de Estágio (TCE)' : 'Termo de Aprendizagem (TCR)'}
                      </h3>
                      <p className="text-xs text-slate-600 font-semibold flex items-center gap-1">
                        <Building size={14} className="text-slate-400" /> Empresa: {c.companyName}
                      </p>
                      <p className="text-xs text-slate-500 flex items-center gap-1">
                        Instituição Conveniada: {c.institutionName}
                      </p>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3 pt-2 text-xs text-slate-500 font-medium">
                      <div className="flex items-center gap-1.5"><Calendar size={14} /> Vigência: {c.durationMonths}m</div>
                      <div className="flex items-center gap-1.5"><DollarSign size={14} /> Bolsa: {c.stipend || "R$ 1.200,00"}</div>
                      <div className="flex items-center gap-1.5"><Clock size={14} /> Transporte: {c.transportation || "R$ 150,00"}</div>
                    </div>
                  </div>

                  <div className="shrink-0 flex flex-col md:items-end gap-3 pt-4 md:pt-0 border-t md:border-t-0 border-slate-100 min-w-[200px]">
                    {/* Visual signatures indicator block */}
                    <div className="text-xs font-semibold text-slate-600 w-full text-left md:text-right space-y-1 select-none">
                      <p className="text-[10px] uppercase text-slate-400 font-bold tracking-wider">Protocolo de Assinaturas:</p>
                      <div className="flex items-center gap-2 md:justify-end mt-1">
                        <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold border ${c.signedByCandidate ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-amber-50 text-amber-700 border-amber-200'}`}>
                          Você {c.signedByCandidate ? '✓' : '●'}
                        </span>
                        <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold border ${c.signedByCompany ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-amber-50 text-amber-700 border-amber-200'}`}>
                          Empresa {c.signedByCompany ? '✓' : '●'}
                        </span>
                        <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold border ${c.signedByInstitution ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-amber-50 text-amber-700 border-amber-200'}`}>
                          Instituição {c.signedByInstitution ? '✓' : '●'}
                        </span>
                      </div>
                    </div>

                    {/* Action Button */}
                    {!c.signedByCandidate ? (
                      <button 
                        onClick={() => setSelectedContract(c)}
                        className="w-full bg-blue-600 text-white font-bold text-xs px-4 py-2 rounded-lg hover:bg-blue-700 transition shadow-sm text-center flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <FileSignature size={15} /> Assinar Termo Digitalmente
                      </button>
                    ) : (
                      <button 
                        onClick={() => setSelectedContract(c)}
                        className="w-full bg-slate-50 hover:bg-slate-150 border border-slate-200 text-slate-700 font-bold text-xs px-4 py-2 rounded-lg transition text-center flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <Info size={15} /> Visualizar Detalhes
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-xl border border-slate-200 p-12 text-center shadow-xs">
              <FileSignature className="mx-auto text-slate-300 mb-3" size={40} />
              <p className="text-slate-700 font-bold">Nenhum termo gerado</p>
              <p className="text-slate-500 text-xs mt-1">Os termos e contratos (TCE) de estágio são gerados pelo Backoffice do INOVA assim que seu currículo é pré-selecionado.</p>
            </div>
          )
        )}
      </div>

      {/* Contract signing view / modal */}
      {selectedContract && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/45 backdrop-blur-xs p-4">
          <div className="w-full max-w-2xl bg-white rounded-xl shadow-2xl flex flex-col max-h-[90vh] overflow-hidden border border-slate-200">
            {/* Modal Header */}
            <header className="px-6 py-4 border-b border-slate-105 bg-slate-50 flex justify-between items-center shrink-0">
              <div className="flex items-center gap-2">
                <FileSignature className="text-blue-600" size={20} />
                <h3 className="font-bold text-slate-900 text-base">
                  {selectedContract.signedByCandidate ? 'Visualizador de Termo' : 'Assinatura Eletrônica do Termo'} - {selectedContract.id}
                </h3>
              </div>
              <button 
                onClick={() => setSelectedContract(null)}
                className="w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center hover:bg-slate-100 text-slate-500 cursor-pointer"
              >
                <X size={15} />
              </button>
            </header>

            {/* Modal Body */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              
              {/* Info alerts */}
              {!selectedContract.signedByCandidate ? (
                <div className="bg-blue-50 border border-blue-200 text-blue-800 rounded-xl p-4 text-xs flex gap-2">
                  <Info size={18} className="text-blue-600 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold">Assinatura Eletrônica pelo ICP-Brasil</h4>
                    <p className="text-blue-700 mt-1">Ao assinar este documento, você declara que concorda com o plano de atividades e os termos de auxílio de estágio legalmente previstos na Lei Federal nº 11.788/08.</p>
                  </div>
                </div>
              ) : (
                <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl p-4 text-xs flex gap-2">
                  <CheckCircle2 size={18} className="text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold">✓ Você assinou este documento</h4>
                    <p className="text-emerald-700 mt-1">Sua via de assinatura foi coletada com sucesso. O documento está em aguardo de conclusão da empresa e de sua Instituição para se tornar Ativo.</p>
                  </div>
                </div>
              )}

              {/* General terms details */}
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 text-xs space-y-3">
                <p className="font-bold text-slate-800 uppercase tracking-wider text-[10px]">Identificação do Vínculo de Estágio:</p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-slate-700">
                  <p><b>Estudante / Estagiário:</b> {selectedContract.candidateName} (CPF: {selectedContract.candidateCpf})</p>
                  <p><b>Razão Concedente:</b> {selectedContract.companyName}</p>
                  <p><b>Instituição Curricular:</b> {selectedContract.institutionName}</p>
                  <p><b>Vigência Acordada:</b> {selectedContract.startDate} até {selectedContract.endDate} ({selectedContract.durationMonths} meses)</p>
                  <p><b>Bolsa Auxílio:</b> {selectedContract.stipend || "R$ 1.200,00/mês"}</p>
                  <p><b>Auxílio Transporte:</b> {selectedContract.transportation || "R$ 150,00/mês"}</p>
                  <p className="col-span-1 md:col-span-2 border-t border-slate-200 pt-2 text-[11px] text-slate-500 italic">
                    Garantia Securitária pelo INOVA: Apólice nº {selectedContract.insurancePolicy || 'AP-381923'} administrada pela {selectedContract.insuranceCompany || 'Sura Seguros'}.
                  </p>
                </div>
              </div>

              {/* Full Text preview simulator */}
              <div className="border border-slate-200 rounded-lg bg-white p-4 h-44 overflow-y-auto text-[10px] text-slate-500 font-mono leading-relaxed select-none">
                <p className="text-center font-bold text-slate-850 text-xs uppercase mb-3 text-slate-800">TERMO DE COMPROMISSO DE ESTÁGIO (TCE)</p>
                <p className="mb-2">Por este instrumento particular de Termo de Compromisso de Estágio, as partes intervenientes, a saber:</p>
                <p className="mb-2"><b>1. UNIDADE CONCEDENTE:</b> {selectedContract.companyName}, doravante denominada simplesmente CONCEDENTE;</p>
                <p className="mb-2"><b>2. ESTAGIÁRIO:</b> {selectedContract.candidateName}, portador do CPF {selectedContract.candidateCpf}, doravante denominado simplesmente ESTAGIÁRIO;</p>
                <p className="mb-2"><b>3. INSTITUIÇÃO DE ENSINO:</b> {selectedContract.institutionName}, doravante denominada simplesmente INSTITUIÇÃO;</p>
                
                <p className="mb-2 pt-2 text-slate-700 font-bold">RESOLVEM estabelecer o plano de estágio de conformidade com as cláusulas seguintes:</p>
                <p className="mb-2"><b>CLÁUSULA PRIMEIRA:</b> O estágio será realizado no período de {selectedContract.startDate} a {selectedContract.endDate}, perfazendo carga diária de 6h (seis horas), totalizando 30h semanais.</p>
                <p className="mb-2"><b>CLÁUSULA SEGUNDA:</b> A CONCEDENTE concederá ao ESTAGIÁRIO bolsa-auxílio de {selectedContract.stipend || "R$ 1.200,00"}, bem como auxílio-transporte no valor de {selectedContract.transportation || "R$ 150,00"}.</p>
                <p className="mb-2"><b>CLÁUSULA TERCEIRA:</b> Este estágio não gera vínculo trabalhista de qualquer espécie, conforme preconiza o art. 3º da Lei nº 11.788/2008.</p>
              </div>

              {/* Signing validation states */}
              {!selectedContract.signedByCandidate && (
                <form onSubmit={handleSignContract} className="border-t border-slate-100 pt-4 space-y-4">
                  {signingSuccess && (
                    <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 rounded p-3 text-xs font-bold leading-normal flex items-center gap-2">
                      <CheckCircle2 size={15} /> Assinatura digital computada com sucesso! Atualizando base de dados...
                    </div>
                  )}

                  {signingError && (
                    <div className="bg-red-50 border border-red-200 text-red-800 rounded p-3 text-xs font-bold">
                      {signingError}
                    </div>
                  )}

                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
                    <p className="text-[11px] font-semibold text-slate-700 mb-2">Preencha sua assinatura digital:</p>
                    <div className="flex gap-4 items-end">
                      <div className="flex-1">
                        <label className="block text-[9px] uppercase font-bold text-slate-400 mb-1">Insira seu Nome Completo para autenticação</label>
                        <input 
                          type="text" 
                          required
                          value={signingPassword}
                          onChange={(e) => setSigningPassword(e.target.value)}
                          placeholder="Digite seu nome completo igual ao currículo" 
                          className="w-full px-3 py-2 border border-slate-200 bg-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 text-xs" 
                        />
                      </div>
                      <button 
                        type="submit"
                        className="bg-blue-600 text-white font-bold text-xs px-5 py-2.5 rounded-lg hover:bg-blue-700 transition cursor-pointer"
                      >
                        Assinar Eletronicamente
                      </button>
                    </div>
                  </div>
                </form>
              )}

            </div>

            {/* Modal Footer */}
            <footer className="px-6 py-4 border-t border-slate-100 bg-slate-50 flex justify-end shrink-0">
              <button 
                onClick={() => setSelectedContract(null)}
                className="px-4 py-2 border border-slate-200 bg-white rounded-md text-xs font-bold text-slate-600 hover:bg-slate-100 cursor-pointer"
              >
                Fechar Visualizador
              </button>
            </footer>
          </div>
        </div>
      )}
    </div>
  );
}
