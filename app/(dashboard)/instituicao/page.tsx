'use client';

import { 
  GraduationCap, 
  Users, 
  FileSignature, 
  ChevronRight, 
  UserCheck, 
  BookOpen, 
  AlertCircle, 
  ArrowUpRight, 
  Search, 
  CheckCircle2, 
  X, 
  Clock, 
  Calendar, 
  Info,
  Building2,
  FileText
} from "lucide-react";
import Link from 'next/link';
import React, { useState, useEffect } from 'react';
import { 
  getContracts, 
  getInstitutions, 
  getCandidates, 
  signContract, 
  getTceTemplate,
  Contract, 
  Institution, 
  Candidate 
} from "@/lib/db";

export default function InstituicaoDashboard() {
  const [contracts, setContracts] = useState<Contract[]>(() => {
    return typeof window !== 'undefined' ? getContracts() : [];
  });
  const [institutions, setInstitutions] = useState<Institution[]>(() => {
    return typeof window !== 'undefined' ? getInstitutions() : [];
  });
  const [candidates, setCandidates] = useState<Candidate[]>(() => {
    return typeof window !== 'undefined' ? getCandidates() : [];
  });
  const [tceTemplate, setTceTemplate] = useState<string>(() => {
    return typeof window !== 'undefined' ? getTceTemplate() : '';
  });

  // Simulated Institution state (allows school coordinators to test the flow)
  const [selectedInstitutionId, setSelectedInstitutionId] = useState<string>('inst-1');

  // Interactive search & filter
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('Todos os Status');
  const [typeFilter, setTypeFilter] = useState('Todos os Tipos');

  // Modal / Detail state
  const [selectedContract, setSelectedContract] = useState<Contract | null>(null);
  
  // Signature Inputs
  const [coordinatorName, setCoordinatorName] = useState('');
  const [signatureError, setSignatureError] = useState('');
  const [signatureSuccess, setSignatureSuccess] = useState(false);

  const loadData = () => {
    setContracts(getContracts());
    setInstitutions(getInstitutions());
    setCandidates(getCandidates());
    setTceTemplate(getTceTemplate());
  };

  useEffect(() => {
    window.addEventListener('inova_db_updated', loadData);
    return () => {
      window.removeEventListener('inova_db_updated', loadData);
    };
  }, []);

  const activeInstitution = institutions.find(inst => inst.id === selectedInstitutionId) || institutions[0];

  // Candidates for this school
  const schoolCandidates = candidates.filter(cand => 
    cand.education?.some(edu => edu.institutionId === selectedInstitutionId) ||
    cand.currentInstitution?.toLowerCase().includes(activeInstitution?.name.toLowerCase())
  );

  // Filter agreements related to this institution
  const filteredContracts = contracts.filter(c => {
    const matchesInstitution = c.institutionId === selectedInstitutionId;
    
    const matchesSearch = 
      c.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.candidateName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.candidateCpf.includes(searchTerm);

    const matchesStatus = 
      statusFilter === 'Todos os Status' ||
      (statusFilter === 'Pendente Assinatura Escola' && !c.signedByInstitution && c.status === 'Aguardando Assinaturas') ||
      (statusFilter === 'Assinado por Nós' && c.signedByInstitution) ||
      (statusFilter === 'Ativo / Homologado' && c.status === 'Ativo') ||
      (statusFilter === 'Encerrado' && c.status === 'Encerrado');

    const matchesType =
      typeFilter === 'Todos os Tipos' ||
      (typeFilter === 'Estágio (TCE)' && c.type === 'TCE') ||
      (typeFilter === 'Jovem Aprendiz (TCR)' && c.type === 'TCR');

    return matchesInstitution && matchesSearch && matchesStatus && matchesType;
  });

  // Calculate metrics
  const totalStudents = schoolCandidates.length || 452; // Fallback to initial dashboard metric if empty
  const enrolledCount = candidates.filter(cand => 
    cand.status === 'Contratado' && (
      cand.education?.some(edu => edu.institutionId === selectedInstitutionId) ||
      cand.currentInstitution?.toLowerCase().includes(activeInstitution?.name.toLowerCase())
    )
  ).length || 128;

  const pendingOurSignature = contracts.filter(c => 
    c.institutionId === selectedInstitutionId && 
    !c.signedByInstitution && 
    c.status === 'Aguardando Assinaturas'
  ).length;

  // Handle signature flow
  const handleSignOnBehalfOfInstitution = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedContract) return;

    if (!coordinatorName.trim()) {
      setSignatureError('Por favor, informe seu nome e cargo como coordenador autorizado.');
      return;
    }

    try {
      setSignatureError('');
      const updated = signContract(selectedContract.id, 'institution');
      if (updated) {
        setSignatureSuccess(true);
        setTimeout(() => {
          setSignatureSuccess(false);
          setCoordinatorName('');
          setSelectedContract(updated);
          loadData();
        }, 1500);
      }
    } catch (err) {
      setSignatureError('Falha interna ao registrar a assinatura digital no blockchain do INOVA.');
    }
  };

  const getStatusBadge = (status: Contract['status'], c: Contract) => {
    if (status === 'Aguardando Assinaturas') {
      if (!c.signedByInstitution) {
        return (
          <span className="inline-flex items-center px-2 py-1 bg-amber-50 text-amber-700 text-[10px] font-bold rounded uppercase tracking-wider border border-amber-200">
            Aguardando Nossa Assinatura
          </span>
        );
      }
      return (
        <span className="inline-flex items-center px-2 py-1 bg-blue-50 text-blue-700 text-[10px] font-bold rounded uppercase tracking-wider border border-blue-100">
          Assinado / Pendente Outros
        </span>
      );
    }
    
    if (status === 'Ativo') {
      return (
        <span className="inline-flex items-center px-2 py-1 bg-emerald-50 text-emerald-700 text-[10px] font-bold rounded uppercase tracking-wider border border-emerald-100">
          Ativo e Homologado
        </span>
      );
    }
    
    if (status === 'Encerrado') {
      return (
        <span className="inline-flex items-center px-2 py-1 bg-slate-100 text-slate-700 text-[10px] font-bold rounded uppercase tracking-wider border border-slate-250">
          Encerrado
        </span>
      );
    }
    return null;
  };

  return (
    <div className="flex flex-col h-full w-full">
      {/* Header */}
      <header className="shrink-0 mb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Painel Institucional de Estágios</h2>
          <p className="text-slate-500 text-sm mt-1">
            Gestão pedagógica de alunos contratados e assinaturas eletrônicas de Termo de Compromisso de Estágio (TCE).
          </p>
        </div>

        {/* Simulated Institution Switcher */}
        <div className="bg-white border border-slate-200 rounded-lg p-3 shadow-xs flex items-center gap-3">
          <div className="text-xs font-bold text-slate-500 flex items-center gap-1">
            <GraduationCap size={15} className="text-blue-600" />
            <span>Instituição Ativa:</span>
          </div>
          <select 
            value={selectedInstitutionId}
            onChange={(e) => {
              setSelectedInstitutionId(e.target.value);
              setSelectedContract(null);
            }}
            className="text-xs font-bold text-slate-800 bg-slate-50 border border-slate-200 rounded px-2.5 py-1 focus:outline-none focus:ring-1 focus:ring-blue-500"
          >
            {institutions.map(inst => (
              <option key={inst.id} value={inst.id}>
                {inst.name}
              </option>
            ))}
          </select>
        </div>
      </header>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6 shrink-0">
        <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Alunos Cadastrados</p>
          <div className="text-2xl font-black text-slate-900">{totalStudents}</div>
          <p className="text-[10px] text-slate-500 mt-1 font-medium">Vinculados à instituição no INOVA</p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Contratados Ativos</p>
          <div className="text-2xl font-black text-emerald-600">{enrolledCount}</div>
          <p className="text-[10px] text-slate-500 mt-1 font-medium">Estágios ou Aprendizagem ativos</p>
        </div>

        <div className="bg-white border border-amber-200 rounded-xl p-4 shadow-sm bg-amber-50/10">
          <p className="text-[10px] font-bold text-amber-600 uppercase tracking-wider mb-1">Assinaturas Pendentes</p>
          <div className="text-2xl font-black text-amber-700">{pendingOurSignature}</div>
          <p className="text-[10px] text-amber-600 mt-1 font-medium flex items-center gap-1">
            <Clock size={11} /> Requer assinatura digital
          </p>
        </div>

        <div className="bg-slate-950 rounded-xl p-4 shadow-sm text-white flex flex-col justify-between">
          <div>
            <p className="text-[9px] font-bold text-blue-400 uppercase tracking-wider mb-0.5">Status Conveniado</p>
            <div className="text-sm font-extrabold">Parceria Integral</div>
          </div>
          <div className="text-[10px] text-slate-300 font-medium flex items-center justify-between mt-2">
            <span>Validade: Dez/2026</span>
            <span className="text-emerald-400 text-[9px] uppercase font-bold">✓ Regular</span>
          </div>
        </div>
      </div>

      {/* Main Grid: Contracts + Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-1 min-h-0">
        {/* Contracts Left column */}
        <div className="lg:col-span-2 flex flex-col min-h-0 bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
          <div className="p-4 border-b border-slate-100 bg-slate-50/40 flex flex-wrap gap-3 items-center justify-between shrink-0">
            <span className="font-bold text-slate-800 text-sm">Contratos de Estágio e Jovem Aprendiz da Escola</span>
            
            <div className="flex gap-2">
              <input 
                type="text" 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Buscar estudante..."
                className="text-xs bg-white border border-slate-200 rounded px-2.5 py-1 focus:outline-none focus:ring-1 focus:ring-blue-500 max-w-[150px]"
              />
              <select 
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="text-xs bg-white border border-slate-200 rounded px-2.5 py-1 focus:outline-none"
              >
                <option>Todos os Status</option>
                <option>Pendente Assinatura Escola</option>
                <option>Assinado por Nós</option>
                <option>Ativo / Homologado</option>
                <option>Encerrado</option>
              </select>
            </div>
          </div>

          {/* Contracts List */}
          <div className="flex-1 overflow-auto divide-y divide-slate-100">
            {filteredContracts.length > 0 ? (
              filteredContracts.map((c) => (
                <div key={c.id} className="p-4 hover:bg-slate-50/70 transition-colors flex items-center justify-between gap-4">
                  <div className="flex gap-3">
                    <div className="w-9 h-9 bg-slate-100 border border-slate-200 rounded-lg flex items-center justify-center text-slate-600 shrink-0 mt-0.5">
                      <FileText size={16} />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-800 flex items-center gap-1.5 flex-wrap">
                        {c.candidateName}
                        <span className="text-[9px] font-mono text-slate-400 bg-slate-100 px-1 rounded">{c.id}</span>
                      </div>
                      <div className="text-[11px] text-slate-500 mt-0.5 font-medium">
                        Curso: {schoolCandidates.find(sc => sc.cpf === c.candidateCpf)?.education?.[0]?.level || "Ensino Regular"} • Empresa: <span className="text-slate-700 font-semibold">{c.companyName}</span>
                      </div>
                      <div className="flex gap-1.5 mt-1.5">
                        <span className={`text-[8px] font-extrabold px-1 rounded border ${c.signedByCandidate ? 'bg-emerald-50 text-emerald-700 border-emerald-100' : 'bg-slate-50 text-slate-400 border-slate-200'}`}>
                          {c.signedByCandidate ? '✓ Aluno' : '● Aluno'}
                        </span>
                        <span className={`text-[8px] font-extrabold px-1 rounded border ${c.signedByCompany ? 'bg-emerald-50 text-emerald-700 border-emerald-100' : 'bg-slate-50 text-slate-400 border-slate-200'}`}>
                          {c.signedByCompany ? '✓ Concedente' : '● Concedente'}
                        </span>
                        <span className={`text-[8px] font-extrabold px-1 rounded border ${c.signedByInstitution ? 'bg-emerald-50 text-emerald-700 border-emerald-100' : 'bg-amber-50 text-amber-700 border-amber-200'}`}>
                          {c.signedByInstitution ? '✓ Escola' : '● Escola'}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <div className="text-right">
                      <div className="text-[10px] font-bold text-blue-600">{c.stipend || "R$ 1.200,00"}</div>
                      <div className="text-[9px] text-slate-400 mt-0.5 font-medium">{c.durationMonths} meses</div>
                    </div>
                    <button 
                      onClick={() => setSelectedContract(c)}
                      className={`text-[11px] font-bold py-1 px-2.5 border rounded-md transition-colors cursor-pointer ${
                        !c.signedByInstitution && c.status === 'Aguardando Assinaturas'
                          ? 'bg-blue-600 text-white border-transparent hover:bg-blue-700'
                          : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      {!c.signedByInstitution && c.status === 'Aguardando Assinaturas' ? 'Assinar Termo' : 'Info'}
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="p-8 text-center text-slate-400 text-xs">
                Nenhum termo de estágio (TCE) aguardando processamento para esta instituição.
              </div>
            )}
          </div>
          <div className="p-3 bg-slate-50 text-[10px] text-slate-500 text-center font-medium border-t border-slate-100 sticky bottom-0">
            Legislação de Estágios: Os convênios são validados digitalmente em conformidade com as diretivas do Ministério da Educação.
          </div>
        </div>

        {/* Dynamic Sidebar Right columns */}
        <div className="flex flex-col gap-4">
          {/* Master template rendering - dynamically pulled from Backoffice */}
          <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-4 flex flex-col min-h-0">
            <h4 className="font-bold text-slate-800 text-xs uppercase tracking-wider mb-2 flex items-center gap-1">
              <FileText size={14} className="text-blue-600" />
              TCE Adotado na Intermediação
            </h4>
            <p className="text-[10px] text-slate-500 mb-3 leading-tight">
              Esse é o texto ativo configurado pelo Backoffice da INOVA. Ele compõe o instrumento legal outorgado pelas partes no sistema.
            </p>
            
            <div className="border border-slate-200 bg-slate-50/50 rounded-lg p-3 text-[10px] text-slate-600 font-mono leading-relaxed h-[230px] overflow-y-auto select-none">
              <p className="whitespace-pre-line">
                {tceTemplate || "Carregando minuta contratual..."}
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100 text-center flex items-center justify-between">
              <span className="text-[9px] text-slate-400 font-semibold font-mono">HASH DIGITAL: SHA-256</span>
              <span className="text-[9px] text-emerald-600 font-bold bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-100">Atualizado e Homologado</span>
            </div>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-blue-900 text-xs">
            <span className="font-bold mb-1.5 flex items-center gap-1.5"><BookOpen size={14} /> Canal de Atendimento</span>
            <p className="opacity-90 leading-relaxed text-[11px]">
              Dúvidas na validação de carga horária letiva ou equivalência de matérias práticas? Envie um e-mail para <b className="font-semibold text-blue-950">coordenacao@inova.edu.br</b> informando o código do termo.
            </p>
          </div>
        </div>
      </div>

      {/* Contract Signature Panel / Modal */}
      {selectedContract && (
        <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/40 backdrop-blur-xs">
          <div className="w-full max-w-2xl bg-white h-full shadow-2xl flex flex-col p-6 overflow-y-auto animate-fade-in relative z-50">
            {/* Modal Header */}
            <header className="flex items-center justify-between border-b border-slate-100 pb-4 mb-6 shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-slate-100 text-slate-700 rounded-lg flex items-center justify-center border border-slate-200">
                  <GraduationCap size={20} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-950">
                    Termo {selectedContract.id} - Análise da Coordenação
                  </h3>
                  <div className="flex items-center gap-2 mt-0.5">
                    {getStatusBadge(selectedContract.status, selectedContract)}
                    <span className="text-[11px] font-mono text-slate-400">Emissor: backoffice</span>
                  </div>
                </div>
              </div>
              <button 
                onClick={() => {
                  setSelectedContract(null);
                  setSignatureError('');
                }}
                className="w-8 h-8 rounded-full border border-slate-200 hover:bg-slate-50 flex items-center justify-center text-slate-600 cursor-pointer"
              >
                <X size={16} />
              </button>
            </header>

            {/* Modal Content */}
            <div className="flex-1 space-y-6">

              {/* Status Alert */}
              {!selectedContract.signedByInstitution && selectedContract.status === 'Aguardando Assinaturas' && (
                <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex gap-3 text-sm text-amber-800">
                  <Clock className="shrink-0 mt-0.5 text-amber-600" size={18} />
                  <div>
                    <h4 className="font-bold">Análise e Validação Pedagógica</h4>
                    <p className="text-amber-750 text-xs mt-1">
                      A instituição deve assinar o termo após auditar a compatibilidade das atividades do estágio com a grade do curso do aluno.
                    </p>
                  </div>
                </div>
              )}

              {selectedContract.signedByInstitution && selectedContract.status === 'Aguardando Assinaturas' && (
                <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 flex gap-3 text-sm text-blue-800">
                  <Clock className="shrink-0 mt-0.5 text-blue-600" size={18} />
                  <div>
                    <h4 className="font-bold">Aguardando Partes Estreitantes</h4>
                    <p className="text-blue-700 text-xs mt-1">
                      Nossa via institucional foi assinada digitalmente com validação acadêmica! Aguardando o estudante ou concedente concluírem suas assinaturas para ativar definitivamente.
                    </p>
                  </div>
                </div>
              )}

              {selectedContract.status === 'Ativo' && (
                <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 flex gap-3 text-sm text-emerald-800">
                  <CheckCircle2 className="shrink-0 mt-0.5 text-emerald-600" size={18} />
                  <div>
                    <h4 className="font-bold font-semibold">TCE Ativo e Homologado</h4>
                    <p className="text-emerald-700 text-xs mt-1">
                      O termo está amparado legalmente e todas as assinaturas foram colhidas. O período de estágio é válido para fins curriculares obrigatórios ou não-obrigatórios.
                    </p>
                  </div>
                </div>
              )}

              {/* Tri-signature Status indicators */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-xs flex flex-col justify-between h-24">
                  <div>
                    <span className="font-bold text-[9px] text-slate-400 uppercase tracking-wider block mb-1">Parte 1 (Estudante)</span>
                    <p className="font-bold text-slate-800 truncate">{selectedContract.candidateName}</p>
                    <p className="text-[10px] text-slate-500">CPF: {selectedContract.candidateCpf}</p>
                  </div>
                  <div>
                    <span className={`inline-flex items-center gap-1 font-bold text-[10px] ${selectedContract.signedByCandidate ? 'text-emerald-600' : 'text-amber-600'}`}>
                      {selectedContract.signedByCandidate ? '✓ Assinou' : '● Aguardando'}
                    </span>
                  </div>
                </div>

                <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-xs flex flex-col justify-between h-24">
                  <div>
                    <span className="font-bold text-[9px] text-slate-400 uppercase tracking-wider block mb-1">Parte 2 (Empresa Concedente)</span>
                    <p className="font-bold text-slate-850 truncate">{selectedContract.companyName}</p>
                    <p className="text-[10px] text-slate-500">CNPJ vinculado</p>
                  </div>
                  <div>
                    <span className={`inline-flex items-center gap-1 font-bold text-[10px] ${selectedContract.signedByCompany ? 'text-emerald-600' : 'text-amber-600'}`}>
                      {selectedContract.signedByCompany ? '✓ Assinou' : '● Aguardando'}
                    </span>
                  </div>
                </div>

                <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-xs flex flex-col justify-between h-24">
                  <div>
                    <span className="font-bold text-[9px] text-slate-400 uppercase tracking-wider block mb-1">Parte 3 (Escola / Nossa)</span>
                    <p className="font-bold text-slate-800 truncate">{selectedContract.institutionName}</p>
                    <p className="text-[10px] text-slate-500">Validação Curricular</p>
                  </div>
                  <div>
                    <span className={`inline-flex items-center gap-1 font-bold text-[10px] ${selectedContract.signedByInstitution ? 'text-emerald-600' : 'text-amber-600'}`}>
                      {selectedContract.signedByInstitution ? '✓ Assinado Eletronicamente' : '● Aguardando'}
                    </span>
                  </div>
                </div>
              </div>

              {/* General Terms and Cláusulas */}
              <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-3">
                <h4 className="font-bold text-slate-800 text-xs uppercase tracking-wider border-b border-slate-100 pb-2">Atributos Regulamentados do Termo</h4>
                
                <div className="grid grid-cols-2 gap-4 text-xs text-slate-600">
                  <div>
                    <p className="text-slate-400 font-bold text-[9px] uppercase">Data de Início do compacto</p>
                    <p className="font-bold text-slate-800 mt-0.5">{selectedContract.startDate}</p>
                  </div>

                  <div>
                    <p className="text-slate-400 font-bold text-[9px] uppercase">Data de Fim estipulado</p>
                    <p className="font-bold text-slate-800 mt-0.5">{selectedContract.endDate} ({selectedContract.durationMonths} meses)</p>
                  </div>

                  <div>
                    <p className="text-slate-400 font-bold text-[9px] uppercase">Bolsa-Auxílio Mensal</p>
                    <p className="font-bold text-blue-600 mt-0.5">{selectedContract.stipend || "R$ 1.250,00"}</p>
                  </div>

                  <div>
                    <p className="text-slate-400 font-bold text-[9px] uppercase">Auxílio Transporte</p>
                    <p className="font-bold text-slate-800 mt-0.5">{selectedContract.transportation || "R$ 150,00"}</p>
                  </div>

                  <div className="col-span-2 border-t border-slate-100 pt-3">
                    <p className="text-slate-400 font-bold text-[9px] uppercase">Apólice de Seguro de Acidentes Pessoais</p>
                    <p className="font-medium text-slate-750 mt-0.5">
                      {selectedContract.insuranceCompany || "Porto Seguro"} sob a apólice federal nº {selectedContract.insurancePolicy || "982-12-882"}.
                    </p>
                  </div>
                </div>
              </div>

              {/* Interactive signature by local coordinator */}
              {!selectedContract.signedByInstitution && selectedContract.status === 'Aguardando Assinaturas' && (
                <form 
                  onSubmit={handleSignOnBehalfOfInstitution} 
                  className="bg-blue-50/50 border border-blue-200 rounded-xl p-4 space-y-3 shrink-0 animate-fade-in"
                >
                  <p className="text-xs font-bold text-blue-900 flex items-center gap-1">
                    <FileSignature size={15} /> Confirmar Assinatura Digital pela Instituição
                  </p>
                  
                  {signatureSuccess ? (
                    <div className="bg-emerald-100 border border-emerald-300 text-emerald-800 rounded px-3 py-2 text-xs font-bold flex items-center gap-2">
                       <CheckCircle2 size={15} /> Assinatura do Coordenador registrada e anexada ao Termo de Compromisso!
                    </div>
                  ) : (
                    <>
                      {signatureError && (
                        <p className="text-[11px] text-red-700 font-bold bg-white border border-red-200 p-2 rounded">{signatureError}</p>
                      )}
                      <div className="flex gap-3 items-end">
                        <div className="flex-1">
                          <label className="block text-[9px] uppercase font-bold text-slate-500 mb-1">Nome e Cargo / Registro do Representante Acadêmico</label>
                          <input 
                            type="text" 
                            value={coordinatorName}
                            onChange={(e) => setCoordinatorName(e.target.value)}
                            placeholder="Ex: Prof. Marcos Silva - Secretário Geral"
                            className="w-full px-3 py-2 border border-slate-200 rounded-lg bg-white focus:outline-none focus:ring-1 focus:ring-blue-600 text-xs font-bold"
                          />
                        </div>
                        <button 
                          type="submit"
                          className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-4 py-2.5 rounded-lg transition shadow-sm cursor-pointer"
                        >
                          Outorgar Convênio
                        </button>
                      </div>
                    </>
                  )}
                </form>
              )}

            </div>

            {/* Modal Footer */}
            <footer className="border-t border-slate-100 pt-4 mt-6 flex justify-end shrink-0">
              <button 
                onClick={() => setSelectedContract(null)}
                className="px-4 py-2 border border-slate-200 bg-white rounded-md text-xs font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer"
              >
                Retornar ao Painel
              </button>
            </footer>
          </div>
        </div>
      )}
    </div>
  );
}
