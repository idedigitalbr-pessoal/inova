'use client';

import { 
  FileSignature, 
  Search, 
  Filter, 
  AlertCircle, 
  FilePlus, 
  ExternalLink, 
  CheckCircle2, 
  X, 
  Clock, 
  Calendar, 
  DollarSign, 
  ShieldAlert, 
  Building, 
  User, 
  GraduationCap,
  ArrowRight
} from "lucide-react";
import Link from "next/link";
import React, { useState, useEffect } from 'react';
import { 
  getContracts, 
  signContract, 
  generateContractForCandidate, 
  getCandidates, 
  getCompanies, 
  getVacancies, 
  getTceTemplate,
  saveTceTemplate,
  Contract, 
  Candidate, 
  Company, 
  Vacancy 
} from "@/lib/db";

export default function ContratosBackofficePage() {
  const [contracts, setContracts] = useState<Contract[]>([]);
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [vacancies, setVacancies] = useState<Vacancy[]>([]);
  
  // Tab control
  const [activeTab, setActiveTab] = useState<'list' | 'template'>('list');
  const [templateText, setTemplateText] = useState('');
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Search state
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('Todos os Status');
  const [typeFilter, setTypeFilter] = useState('Todos os Tipos');

  // Modal / Slide-over state
  const [selectedContract, setSelectedContract] = useState<Contract | null>(null);
  const [isNewTermOpen, setIsNewTermOpen] = useState(false);

  // Form states for creating a custom term
  const [selectedCpf, setSelectedCpf] = useState('');
  const [selectedVacancyId, setSelectedVacancyId] = useState('');
  const [customStipend, setCustomStipend] = useState('');
  const [customDuration, setCustomDuration] = useState('6');
  const [formError, setFormError] = useState('');

  // Loaded successfully trigger
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const loadAll = () => {
      setContracts(getContracts());
      setCandidates(getCandidates());
      setVacancies(getVacancies());
      setTemplateText(getTceTemplate());
      setLoaded(true);
    };

    loadAll();
    window.addEventListener('inova_db_updated', loadAll);
    return () => {
      window.removeEventListener('inova_db_updated', loadAll);
    };
  }, []);

  // Handle Term Generation
  const handleCreateTerm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCpf) {
      setFormError('Por favor, selecione um estudante.');
      return;
    }
    if (!selectedVacancyId) {
      setFormError('Por favor, selecione uma vaga de referência.');
      return;
    }

    try {
      setFormError('');
      const duration = parseInt(customDuration, 10) || 6;
      const createdContract = generateContractForCandidate(selectedCpf, selectedVacancyId, {
        durationMonths: duration,
        stipend: customStipend ? `R$ ${customStipend} / mês` : undefined
      });

      setIsNewTermOpen(false);
      setSelectedCpf('');
      setSelectedVacancyId('');
      setCustomStipend('');
      
      // Auto-focus the newly created contract to sign/inspect
      setSelectedContract(createdContract);
    } catch (err: any) {
      setFormError(err.message || 'Erro ao gerar o contrato');
    }
  };

  // Simulate Signatures inside slide over
  const handleSignatureSimulate = (role: 'candidate' | 'company' | 'institution') => {
    if (!selectedContract) return;

    const updated = signContract(selectedContract.id, role);
    if (updated) {
      setSelectedContract(updated);
      setContracts(getContracts());
    }
  };

  // Filter application
  const filteredContracts = contracts.filter(c => {
    const matchesSearch = 
      c.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.candidateName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.candidateCpf.includes(searchTerm) ||
      c.companyName.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = 
      statusFilter === 'Todos os Status' ||
      (statusFilter === 'Aguardando Assinaturas' && c.status === 'Aguardando Assinaturas') ||
      (statusFilter === 'Ativo / Assinado' && c.status === 'Ativo') ||
      (statusFilter === 'Em Renovação' && c.status === 'Em Renovação') ||
      (statusFilter === 'Encerrados / Rescindidos' && c.status === 'Encerrado');

    const matchesType =
      typeFilter === 'Todos os Tipos' ||
      (typeFilter === 'Termo de Compromisso de Estágio (TCE)' && c.type === 'TCE') ||
      (typeFilter === 'Contrato Jovem Aprendiz' && c.type === 'TCR') ||
      (typeFilter === 'Convênio Escolar' && c.type === 'Convenio');

    return matchesSearch && matchesStatus && matchesType;
  });

  const getStatusBadge = (status: Contract['status']) => {
    switch (status) {
      case 'Aguardando Assinaturas':
        return (
          <span className="inline-flex items-center px-2 py-1 bg-amber-50 text-amber-700 text-[10px] font-bold rounded uppercase tracking-wider border border-amber-200">
            Pendente
          </span>
        );
      case 'Ativo':
        return (
          <span className="inline-flex items-center px-2 py-1 bg-emerald-50 text-emerald-700 text-[10px] font-bold rounded uppercase tracking-wider border border-emerald-100">
            Ativo
          </span>
        );
      case 'Em Renovação':
        return (
          <span className="inline-flex items-center px-2 py-1 bg-sky-50 text-sky-700 text-[10px] font-bold rounded uppercase tracking-wider border border-sky-100">
            Em Renovação
          </span>
        );
      case 'Encerrado':
        return (
          <span className="inline-flex items-center px-2 py-1 bg-slate-100 text-slate-700 text-[10px] font-bold rounded uppercase tracking-wider border border-slate-200">
            Encerrado
          </span>
        );
      default:
        return null;
    }
  };

  const getSignatureSummaryText = (c: Contract) => {
    const total = 3;
    let signed = 0;
    if (c.signedByCandidate) signed++;
    if (c.signedByCompany) signed++;
    if (c.signedByInstitution) signed++;

    if (signed === total) {
      return "100% Assinado Eletronicamente";
    }
    return `Assinado por ${signed} de ${total} partes`;
  };

  return (
    <div className="flex flex-col h-full w-full">
      <header className="shrink-0 mb-4 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Contratos e Termos</h2>
          <p className="text-slate-500 text-sm mt-1">Gestão eletrônica de TCRs, TCEs e Convênios institucionais com assinaturas digitais.</p>
        </div>
        <div className="flex items-center gap-2">
           <button 
             onClick={() => setIsNewTermOpen(true)}
             className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-semibold hover:bg-blue-700 transition-colors shadow-sm cursor-pointer"
           >
              <FilePlus size={16} /> Gerar Novo Termo
           </button>
        </div>
      </header>

      {/* Tab Navigation */}
      <div className="flex border-b border-slate-200 mb-4 shrink-0">
        <button 
          onClick={() => setActiveTab('list')}
          className={`px-4 py-2 text-xs font-bold border-b-2 tracking-tight transition-all duration-150 cursor-pointer ${
            activeTab === 'list' 
              ? 'border-blue-600 text-blue-600' 
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          Lista de Contratos
        </button>
        <button 
          onClick={() => setActiveTab('template')}
          className={`px-4 py-2 text-xs font-bold border-b-2 tracking-tight transition-all duration-150 cursor-pointer ${
            activeTab === 'template' 
              ? 'border-blue-600 text-blue-600' 
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          Modelo/TCE Padrão
        </button>
      </div>

      {activeTab === 'list' ? (
        <>
          {/* Persistent Filters Area */}
          <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm shrink-0 mb-4 flex flex-wrap gap-4 items-end animate-fade-in">
             <div className="flex-1 min-w-[200px]">
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Buscar Contrato</label>
                <div className="relative">
                   <Search className="absolute left-3 top-2.5 text-slate-400" size={16} />
                   <input 
                     type="text" 
                     value={searchTerm}
                     onChange={(e) => setSearchTerm(e.target.value)}
                     placeholder="Código, CPF Candidato ou Empresa..." 
                     className="w-full pl-9 pr-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-colors" 
                   />
                </div>
             </div>
             <div className="w-48">
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Status Documental</label>
                <select 
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-colors"
                >
                   <option>Todos os Status</option>
                   <option>Aguardando Assinaturas</option>
                   <option>Ativo / Assinado</option>
                   <option>Em Renovação</option>
                   <option>Encerrados / Rescindidos</option>
                </select>
             </div>
             <div className="w-48">
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Tipo de Termo</label>
                <select 
                  value={typeFilter}
                  onChange={(e) => setTypeFilter(e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-colors"
                >
                   <option>Todos os Tipos</option>
                   <option>Termo de Compromisso de Estágio (TCE)</option>
                   <option>Contrato Jovem Aprendiz</option>
                   <option>Convênio Escolar</option>
                </select>
             </div>
          </div>

          {/* Grid List content */}
          <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden flex-1 flex flex-col min-h-0 animate-fade-in">
            <div className="flex-1 overflow-auto">
              <table className="w-full text-left border-collapse whitespace-nowrap min-w-[900px]">
                <thead className="bg-slate-50 border-b border-slate-200 sticky top-0 z-10 shadow-sm font-semibold text-slate-600">
                  <tr>
                    <th className="px-5 py-3 text-[10px] font-bold text-slate-500 uppercase tracking-wider w-24">Código Doc</th>
                    <th className="px-5 py-3 text-[10px] font-bold text-slate-500 uppercase tracking-wider">Partes Integrantes</th>
                    <th className="px-5 py-3 text-[10px] font-bold text-slate-500 uppercase tracking-wider">Vigência</th>
                    <th className="px-5 py-3 text-[10px] font-bold text-slate-500 uppercase tracking-wider">Status das Assinaturas</th>
                    <th className="px-5 py-3 text-[10px] font-bold text-slate-500 uppercase tracking-wider text-right">Ações</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {filteredContracts.length > 0 ? (
                    filteredContracts.map((c) => (
                      <tr key={c.id} className="hover:bg-slate-50 transition-colors group">
                        <td className="px-5 py-4 align-top font-mono text-slate-600 text-xs font-semibold">{c.id}</td>
                        <td className="px-5 py-4 align-top whitespace-normal min-w-[320px]">
                          <div className="font-bold text-slate-800 text-xs mb-1">Estudante: {c.candidateName}</div>
                          <div className="font-semibold text-slate-600 text-[11px] mb-1">Empresa: {c.companyName}</div>
                          <div className="text-slate-500 text-[10px] italic">Instituição: {c.institutionName}</div>
                          {c.vacancyTitle && (
                            <div className="text-[10px] text-blue-600 font-medium mt-1 inline-flex items-center gap-1 bg-blue-50/70 border border-blue-100 rounded px-1.5 py-0.5">
                              Vaga: {c.vacancyTitle}
                            </div>
                          )}
                        </td>
                        <td className="px-5 py-4 align-top text-xs text-slate-600">
                          <div className="mb-0.5"><span className="font-medium">Início:</span> {c.startDate}</div>
                          <div><span className="font-medium">Fim:</span> {c.endDate} ({c.durationMonths}m)</div>
                        </td>
                        <td className="px-5 py-4 align-top">
                          <div className="mb-1">{getStatusBadge(c.status)}</div>
                          <div className="text-[10px] text-slate-500 font-medium">{getSignatureSummaryText(c)}</div>
                          {/* Visual Signature Progress Dots */}
                          <div className="flex gap-1.5 mt-1">
                            <span title={`Estudante: ${c.signedByCandidate ? 'Assinado' : 'Pendente'}`} className={`w-2.5 h-2.5 rounded-full border ${c.signedByCandidate ? 'bg-emerald-500 border-emerald-600' : 'bg-slate-200 border-slate-300'}`} />
                            <span title={`Empresa: ${c.signedByCompany ? 'Assinado' : 'Pendente'}`} className={`w-2.5 h-2.5 rounded-full border ${c.signedByCompany ? 'bg-emerald-500 border-emerald-600' : 'bg-slate-200 border-slate-300'}`} />
                            <span title={`Instituição: ${c.signedByInstitution ? 'Assinado' : 'Pendente'}`} className={`w-2.5 h-2.5 rounded-full border ${c.signedByInstitution ? 'bg-emerald-500 border-emerald-600' : 'bg-slate-200 border-slate-300'}`} />
                          </div>
                        </td>
                        <td className="px-5 py-4 align-top text-right">
                           <button 
                             onClick={() => setSelectedContract(c)}
                             className="inline-flex items-center gap-1.5 py-1.5 px-3 bg-white border border-slate-200 text-slate-700 font-semibold text-xs rounded hover:bg-slate-50 shadow-sm transition-colors cursor-pointer hover:border-blue-300 hover:text-blue-600"
                           >
                              <ExternalLink size={14} /> Analisar
                           </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={5} className="px-5 py-10 text-center text-slate-500 font-medium">
                        Nenhum termo ou contrato localizado com os filtros inseridos.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </>
      ) : (
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm flex-1 flex flex-col min-h-0 animate-fade-in">
          <div className="flex-1 flex flex-col md:flex-row gap-5 min-h-0">
            {/* Template editing form */}
            <div className="flex-1 flex flex-col">
              <div className="mb-4">
                <h3 className="font-bold text-slate-900 text-sm">Editor do Termo de Compromisso de Estágio (TCE Padrão)</h3>
                <p className="text-slate-500 text-xs mt-1 leading-normal">
                  Personalize as diretrizes da minuta para contratos autuados. Alterações efetuadas aqui modificam instantaneamente as vias da CONCEDENTE e da INSTITUIÇÃO.
                </p>
              </div>

              <div className="flex-1 flex flex-col gap-3 min-h-0">
                <textarea 
                  value={templateText}
                  onChange={(e) => setTemplateText(e.target.value)}
                  className="flex-1 p-4 border border-slate-200 bg-slate-50/50 rounded-lg text-xs font-mono focus:bg-white focus:outline-none focus:ring-1 focus:ring-blue-600 leading-relaxed font-bold overflow-y-auto"
                />

                <div className="shrink-0 flex items-center justify-between pt-1">
                  {saveSuccess ? (
                    <span className="text-emerald-700 font-bold text-xs bg-emerald-50 px-3 py-1.5 rounded border border-emerald-100 flex items-center gap-1.5 animate-pulse">
                      <CheckCircle2 size={14} /> Alterações aplicadas com sucesso à matriz contratual do sistema!
                    </span>
                  ) : (
                    <span className="text-slate-400 text-[10px] font-medium leading-normal">
                      * Redija as cláusulas oficiais em estrita conformidade técnica com o plano de estágio outorgado.
                    </span>
                  )}

                  <button 
                    onClick={() => {
                      saveTceTemplate(templateText);
                      setSaveSuccess(true);
                      setTimeout(() => setSaveSuccess(false), 2000);
                    }}
                    className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-xs font-bold shadow-sm transition-colors cursor-pointer"
                  >
                    Salvar Novo Padrão
                  </button>
                </div>
              </div>
            </div>

            {/* Sidebar Guide */}
            <div className="w-72 bg-slate-50 border border-slate-100 rounded-lg p-4 shrink-0 flex flex-col text-[11px] leading-relaxed space-y-3">
              <span className="font-black text-slate-800 text-[10px] uppercase tracking-wider block border-b border-slate-200 pb-1.5">Matriz de Apoio Legal</span>
              <p className="text-slate-500">
                O Portal INOVA auxilia os agentes de fomento na validação do Termo de Compromisso de Estágio, servindo como ambiente eletrônico em total correspondência com a Lei nº 11.788/2008.
              </p>
              <div className="bg-amber-50/50 border border-amber-100 p-2.5 rounded text-amber-900">
                <span className="font-bold block mb-0.5">Nota Importante:</span>
                Todas as vias assinadas guardam autenticidade legal e referências completas de auditoria do blockchain fictício do INOVA.
              </div>
              <div className="pt-3 text-center">
                <button 
                  type="button"
                  onClick={() => setTemplateText(`TERMO DE COMPROMISSO DE ESTÁGIO (TCE) - PORTAL INOVA\n\nEste instrumento regula as condições de estágio com base na Lei Federal (Brasil) nº 11.788, de 25 de Setembro de 2008:\n\nCLÁUSULA PRIMEIRA - Das Atividades e Plano de Trabalho:\nAs atividades práticas de estágio acordadas entre a CONCEDENTE e o ESTUDANTE deverão obrigatoriamente ser correlatas com a grade curricular do curso ministrado pela INSTITUIÇÃO DE ENSINO, com aval pedagógico explícito.\n\nCLÁUSULA SEGUNDA - Do Horário e Jornada:\nA jornada de atividades práticas concordada não poderá ultrapassar o teto de 6 (seis) horas diárias e 30 (trinta) horas semanais, devendo haver compatibilidade integral com o horário escolar do aluno.`)}
                  className="text-blue-600 hover:text-blue-850 font-bold hover:underline"
                >
                  Restaurar Texto Padrão
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Slide-over analysis panel */}
      {selectedContract && (
        <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/40 backdrop-blur-xs">
          <div className="w-full max-w-2xl bg-white h-full shadow-2xl flex flex-col p-6 overflow-y-auto animate-fade-in relative z-50">
            {/* Header */}
            <header className="flex items-center justify-between border-b border-slate-100 pb-4 mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-slate-100 text-slate-700 rounded-lg flex items-center justify-center border border-slate-200">
                  <FileSignature size={20} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-950 flex items-center gap-2">
                    Análise do Termo {selectedContract.id}
                  </h3>
                  <div className="flex items-center gap-2 mt-0.5">
                    {getStatusBadge(selectedContract.status)}
                    <span className="text-[11px] font-mono text-slate-500">{selectedContract.type === 'TCE' ? 'Estágio (TCE)' : 'Jovem Aprendiz (TCR)'}</span>
                  </div>
                </div>
              </div>
              <button 
                onClick={() => setSelectedContract(null)}
                className="w-8 h-8 rounded-full border border-slate-200 hover:bg-slate-50 flex items-center justify-center text-slate-600 hover:text-red-600 cursor-pointer"
              >
                <X size={16} />
              </button>
            </header>

            {/* Document details */}
            <div className="flex-1 space-y-6">
              
              {/* Alert pending signatures */}
              {selectedContract.status === 'Aguardando Assinaturas' && (
                <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex gap-3 text-sm text-amber-800">
                  <Clock className="shrink-0 mt-0.5 text-amber-600" size={18} />
                  <div>
                    <p className="font-bold">Aguardando Assinaturas Digitais</p>
                    <p className="text-amber-700 text-xs mt-1">Este termo necessita de assinatura digital de todas as partes intervenientes para passar de Pendente para o status <b>Ativo</b> no banco do INOVA.</p>
                  </div>
                </div>
              )}

              {/* Success fully active */}
              {selectedContract.status === 'Ativo' && (
                <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 flex gap-3 text-sm text-emerald-800">
                  <CheckCircle2 className="shrink-0 mt-0.5 text-emerald-600" size={18} />
                  <div>
                    <p className="font-bold">Contrato Verificado & Ativo</p>
                    <p className="text-emerald-700 text-xs mt-1">Este termo foi 100% assinado por todas as partes e está juridicamente ativo na base do Instituto INOVA.</p>
                  </div>
                </div>
              )}

              {/* Intervening Parties Card group */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 relative overflow-hidden">
                  <div className="absolute top-2 right-2 text-slate-300">
                    <User size={16} />
                  </div>
                  <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Estudante</h4>
                  <p className="font-bold text-slate-800 text-xs leading-tight">{selectedContract.candidateName}</p>
                  <p className="text-[10px] text-slate-500 mt-1">CPF: {selectedContract.candidateCpf}</p>
                  
                  <div className="mt-4 border-t border-slate-200/60 pt-3 flex items-center gap-1.5">
                    {selectedContract.signedByCandidate ? (
                      <span className="inline-flex items-center gap-1.5 text-xs text-emerald-600 font-bold">
                        <CheckCircle2 size={13} /> Assinado
                      </span>
                    ) : (
                      <button 
                        onClick={() => handleSignatureSimulate('candidate')}
                        className="w-full py-1 text-center bg-blue-100 hover:bg-blue-200 text-blue-700 text-[10px] font-bold rounded cursor-pointer transition-colors"
                      >
                        Simular Assinatura
                      </button>
                    )}
                  </div>
                </div>

                <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 relative overflow-hidden">
                  <div className="absolute top-2 right-2 text-slate-300">
                    <Building size={16} />
                  </div>
                  <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Empresa Co-participe</h4>
                  <p className="font-bold text-slate-800 text-xs leading-tight">{selectedContract.companyName}</p>
                  <p className="text-[10px] text-slate-500 mt-1">Status: Ativa no INOVA</p>
                  
                  <div className="mt-4 border-t border-slate-200/60 pt-3 flex items-center gap-1.5">
                    {selectedContract.signedByCompany ? (
                      <span className="inline-flex items-center gap-1.5 text-xs text-emerald-600 font-bold">
                        <CheckCircle2 size={13} /> Assinado
                      </span>
                    ) : (
                      <button 
                        onClick={() => handleSignatureSimulate('company')}
                        className="w-full py-1 text-center bg-blue-100 hover:bg-blue-200 text-blue-700 text-[10px] font-bold rounded cursor-pointer transition-colors"
                      >
                        Simular Assinatura
                      </button>
                    )}
                  </div>
                </div>

                <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 relative overflow-hidden">
                  <div className="absolute top-2 right-2 text-slate-300">
                    <GraduationCap size={16} />
                  </div>
                  <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Instituição de Ensino</h4>
                  <p className="font-bold text-slate-800 text-xs leading-tight">{selectedContract.institutionName}</p>
                  <p className="text-[10px] text-slate-500 mt-1">Estudo Conveniado</p>
                  
                  <div className="mt-4 border-t border-slate-200/60 pt-3 flex items-center gap-1.5">
                    {selectedContract.signedByInstitution ? (
                      <span className="inline-flex items-center gap-1.5 text-xs text-emerald-600 font-bold">
                        <CheckCircle2 size={13} /> Assinado
                      </span>
                    ) : (
                      <button 
                        onClick={() => handleSignatureSimulate('institution')}
                        className="w-full py-1 text-center bg-blue-100 hover:bg-blue-200 text-blue-700 text-[10px] font-bold rounded cursor-pointer transition-colors"
                      >
                        Simular Assinatura
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Cláusulas & Vigência Details */}
              <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4 shadow-xs">
                <h4 className="font-bold text-slate-900 border-b border-slate-100 pb-2 text-sm">Cláusulas e Condições de Estágio</h4>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-600">
                  <div className="flex items-center gap-2">
                    <Calendar size={16} className="text-slate-400" />
                    <div>
                      <p className="text-slate-400 font-semibold text-[10px] uppercase">Data de Início do Contrato</p>
                      <p className="font-bold text-slate-800 mt-0.5">{selectedContract.startDate}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <Calendar size={16} className="text-slate-400" />
                    <div>
                      <p className="text-slate-400 font-semibold text-[10px] uppercase">Data de Encerramento</p>
                      <p className="font-bold text-slate-800 mt-0.5">{selectedContract.endDate} ({selectedContract.durationMonths} Meses)</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <DollarSign size={16} className="text-slate-400" />
                    <div>
                      <p className="text-slate-400 font-semibold text-[10px] uppercase">Bolsa-Auxílio / Contraprestação</p>
                      <p className="font-bold text-blue-600 mt-0.5">{selectedContract.stipend || "R$ 1.200,00"}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <DollarSign size={16} className="text-slate-400" />
                    <div>
                      <p className="text-slate-400 font-semibold text-[10px] uppercase">Auxílio Transporte</p>
                      <p className="font-bold text-slate-800 mt-0.5">{selectedContract.transportation || "R$ 150,00 / mês"}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 col-span-1 md:col-span-2 border-t border-slate-100 pt-3">
                    <ShieldAlert size={16} className="text-slate-400" />
                    <div>
                      <p className="text-slate-400 font-semibold text-[10px] uppercase">Apólice de Seguro de Vida Obrigatória (Sura)</p>
                      <p className="font-semibold text-slate-700 mt-0.5">Seguradora: {selectedContract.insuranceCompany || "Sura Seguros"} - Apólice: {selectedContract.insurancePolicy || "AP-281923"}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Legal Text Placeholder */}
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-[11px] text-slate-500 leading-relaxed overflow-hidden">
                <p className="font-semibold text-slate-700 mb-1">Cláusula 1ª - Da Natureza do Estágio</p>
                <p className="mb-2">O estágio de que trata este instrumento é regido nos estritos termos da Lei Federal nº 11.788, de 25 de setembro de 2008, e objetiva proporcionar ao estudante experiência prática e teórica de complementação curricular de aprendizado sob coordenação do Instituto INOVA como intermediador.</p>
                
                <p className="font-semibold text-slate-700 mb-1">Cláusula 2ª - Da Ausência de Vínculo Empregatício</p>
                <p>Nos termos do artigo 3º da Lei nº 11.788/2008, as atividades descritas neste plano de estágio não caracterizam sob nenhuma hipótese vínculo de emprego de qualquer natureza com a Unidade Concedente.</p>
              </div>

            </div>

            {/* Footer */}
            <footer className="border-t border-slate-100 pt-4 mt-6 flex justify-end gap-2">
              <button 
                onClick={() => setSelectedContract(null)}
                className="px-4 py-2 border border-slate-200 rounded-md text-xs font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer"
              >
                Retornar
              </button>
            </footer>
          </div>
        </div>
      )}

      {/* Slide-over New Term creation */}
      {isNewTermOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-xs">
          <form 
            onSubmit={handleCreateTerm}
            className="w-full max-w-lg bg-white rounded-xl shadow-2xl flex flex-col p-6 animate-fade-in relative z-50 border border-slate-200"
          >
            {/* Header */}
            <header className="flex items-center justify-between border-b border-slate-100 pb-4 mb-4">
              <div className="flex items-center gap-2">
                <FilePlus className="text-blue-600" size={20} />
                <h3 className="text-base font-bold text-slate-950">
                  Gerar Termo de Compromisso (TCE / TCR)
                </h3>
              </div>
              <button 
                type="button"
                onClick={() => setIsNewTermOpen(false)}
                className="w-8 h-8 rounded-full border border-slate-200 hover:bg-slate-50 flex items-center justify-center text-slate-600 cursor-pointer"
              >
                <X size={16} />
              </button>
            </header>

            {formError && (
              <div className="bg-red-50 border border-red-200 text-red-800 rounded px-3 py-2 text-xs font-semibold flex items-center gap-2 mb-4">
                <AlertCircle size={15} /> {formError}
              </div>
            )}

            {/* Body */}
            <div className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1 text-[10px]">Candidato / Estudante</label>
                <select 
                  value={selectedCpf}
                  onChange={(e) => setSelectedCpf(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 bg-slate-50 focus:bg-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
                >
                  <option value="">-- Escolha um Estudante cadastrado --</option>
                  {candidates.map(cand => (
                    <option key={cand.id} value={cand.cpf}>
                      {cand.name} - CPF: {cand.cpf} ({cand.status})
                    </option>
                  ))}
                </select>
                <p className="text-[10px] text-slate-400 mt-1">Busque alunos matriculados ativos no banco.</p>
              </div>

              <div>
                <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1 text-[10px]">Vaga Concedente (Empresa Intermediada)</label>
                <select 
                  value={selectedVacancyId}
                  onChange={(e) => setSelectedVacancyId(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 bg-slate-50 focus:bg-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
                >
                  <option value="">-- Escolha a Vaga de Referência --</option>
                  {vacancies.map(v => (
                    <option key={v.id} value={v.id}>
                      [{v.companyName}] {v.title} - {v.type === 'estagio' ? 'Estágio' : 'Aprendiz'}
                    </option>
                  ))}
                </select>
                <p className="text-[10px] text-slate-400 mt-1">Seleciona a empresa concessora e o tipo do termo com base no escopo regulador.</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1 text-[10px]">Duração (Meses)</label>
                  <select 
                    value={customDuration}
                    onChange={(e) => setCustomDuration(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 bg-slate-50 focus:bg-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="6">6 Meses (Curto)</option>
                    <option value="12">12 Meses (Estágio Padrão)</option>
                    <option value="24">24 Meses (Jovem Aprendiz)</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1 text-[10px]">Bolsa Auxílio (R$)</label>
                  <input 
                    type="text" 
                    value={customStipend}
                    onChange={(e) => setCustomStipend(e.target.value)}
                    placeholder="Ex: 1.200,00" 
                    className="w-full px-3 py-2 border border-slate-200 bg-slate-50 focus:bg-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" 
                  />
                </div>
              </div>
            </div>

            {/* Footer */}
            <footer className="border-t border-slate-100 pt-4 mt-6 flex justify-end gap-2">
              <button 
                type="button"
                onClick={() => setIsNewTermOpen(false)}
                className="px-4 py-2 border border-slate-200 rounded-md text-xs font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer"
              >
                Cancelar
              </button>
              <button 
                type="submit"
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md text-xs font-semibold cursor-pointer shadow-sm transition-colors"
              >
                Gerar Termo
              </button>
            </footer>
          </form>
        </div>
      )}
    </div>
  );
}
