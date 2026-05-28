'use client';

import { Search, Building, Briefcase, FileSignature, Users, AlertTriangle, Clock, Activity, CheckCircle2, ChevronRight, RefreshCw, Bell, Info } from "lucide-react";
import Link from "next/link";
import React, { useEffect, useState } from 'react';
import { 
  getCandidates, 
  getVacancies, 
  getCompanies, 
  getApplications, 
  getAuditLogs, 
  getBackofficeNotifications, 
  logAuditActivity, 
  BackofficeAlert, 
  AuditLog 
} from '@/lib/db';

export default function BackofficePage() {
  const [candidateCount, setCandidateCount] = useState(() => getCandidates().length);
  const [vacancyCount, setVacancyCount] = useState(() => getVacancies().filter(v => v.status === 'Aberta').length);
  const [companyCount, setCompanyCount] = useState(() => getCompanies().length);
  const [hiredCount, setHiredCount] = useState(() => getApplications().filter(a => a.status === 'Contratado').length);
  const [logs, setLogs] = useState<AuditLog[]>(() => getAuditLogs().slice(0, 5));
  const [alerts, setAlerts] = useState<BackofficeAlert[]>(() => getBackofficeNotifications());
  const [alertFilter, setAlertFilter] = useState<'all' | 'expiry' | 'pending_signature'>('all');
  const [loadingAlertId, setLoadingAlertId] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    const handleUpdate = () => {
      setCandidateCount(getCandidates().length);
      setVacancyCount(getVacancies().filter(v => v.status === 'Aberta').length);
      setCompanyCount(getCompanies().length);
      setHiredCount(getApplications().filter(a => a.status === 'Contratado').length);
      setLogs(getAuditLogs().slice(0, 5));
      setAlerts(getBackofficeNotifications());
    };

    window.addEventListener('inova_db_updated', handleUpdate);
    return () => {
       window.removeEventListener('inova_db_updated', handleUpdate);
    };
  }, []);

  const handleTriggerReminder = (alert: BackofficeAlert) => {
    setLoadingAlertId(alert.id);
    setTimeout(() => {
      logAuditActivity(
        "Cobrança de Assinatura",
        `Disparado lembrete de assinatura para o Estudante: ${alert.candidateName} e Empresa: ${alert.companyName} solicitando urgência no contrato ${alert.contractId}.`,
        "Carlos (Backoffice)"
      );
      setLoadingAlertId(null);
      setToastMessage(`Notificação de cobrança enviada no WhatsApp & E-mail para as partes do contrato ${alert.contractId}!`);
      setTimeout(() => setToastMessage(null), 4000);
    }, 800);
  };

  const handleNotifyExpiry = (alert: BackofficeAlert) => {
    setLoadingAlertId(alert.id);
    setTimeout(() => {
      logAuditActivity(
        "Renovação de Contrato",
        `Alerta de vencimento tratado. Proposta de aditivo iniciada preventivamente para ${alert.candidateName} no contrato ${alert.contractId}.`,
        "Carlos (Backoffice)"
      );
      setLoadingAlertId(null);
      setToastMessage(`Alerta de expiração tratado para o contrato ${alert.contractId}! Renovação iniciada.`);
      setTimeout(() => setToastMessage(null), 4000);
    }, 850);
  };

  const filteredAlerts = alerts.filter(alert => {
    if (alertFilter === 'all') return true;
    return alert.type === alertFilter;
  });

  return (
    <div className="flex flex-col gap-6 h-full w-full">
      <header className="shrink-0 mb-2 flex items-center justify-between">
         <div>
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Dashboard Executivo</h1>
            <p className="text-slate-500 mt-1">Visão geral unificada em tempo real da operação e triagem avançada do programa INOVA.</p>
         </div>
      </header>

      {/* Dynamic Primary Indicators */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 shrink-0">
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col">
          <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">Currículos no Banco</p>
          <div className="flex items-center justify-between mb-3">
            <p className="text-3xl font-extrabold text-slate-900">{candidateCount}</p>
            <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center">
              <Users size={16} className="text-blue-600" />
            </div>
          </div>
          <p className="text-[11px] font-medium text-slate-500 mt-auto">
             Preenchimento autônomo via portal
          </p>
        </div>
        
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col">
          <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">Vagas Operacionais Ativas</p>
          <div className="flex items-center justify-between mb-3">
            <p className="text-3xl font-extrabold text-slate-900">{vacancyCount}</p>
            <div className="w-8 h-8 rounded-full bg-amber-50 flex items-center justify-center">
              <Briefcase size={16} className="text-amber-600" />
            </div>
          </div>
          <p className="text-[11px] font-medium text-amber-600 flex items-center gap-1 mt-auto">
            Disponíveis para candidatura
          </p>
        </div>
        
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col">
          <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">Empresas Monitoradas</p>
          <div className="flex items-center justify-between mb-3">
            <p className="text-3xl font-extrabold text-slate-900">{companyCount}</p>
            <div className="w-8 h-8 rounded-full bg-indigo-50 flex items-center justify-center">
              <Building size={16} className="text-indigo-600" />
            </div>
          </div>
          <p className="text-[11px] font-medium text-slate-500 mt-auto">
             Parceiras do polo metropolitano
          </p>
        </div>
        
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col">
          <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">Contratações Fechadas</p>
          <div className="flex items-center justify-between mb-3">
            <p className="text-3xl font-extrabold text-slate-900">{hiredCount}</p>
            <div className="w-8 h-8 rounded-full bg-emerald-50 flex items-center justify-center">
              <FileSignature size={16} className="text-emerald-600" />
            </div>
          </div>
          <p className="text-[11px] font-semibold text-emerald-600 flex items-center gap-1 mt-auto">
            Vínculo regulamentar concluído
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-1 items-start">
         <div className="lg:col-span-2 space-y-6">
            
            {/* Alertas Urgentes Section - TCEs & Assinaturas */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col animate-fade-in shadow-rose-100/40">
              <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                <div className="flex items-center gap-2.5">
                  <div className="p-1.5 bg-rose-50 text-rose-600 border border-rose-100 rounded-lg">
                    <AlertTriangle size={18} />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-850 text-sm">Alertas Operacionais de TCEs e Assinaturas</h3>
                    <p className="text-slate-500 text-[10px] mt-0.5">Triagem de contratos travados há mais de 5 dias ou vencendo em até 30 dias.</p>
                  </div>
                </div>
                <span className="px-2.5 py-0.5 text-xs font-bold text-rose-700 bg-rose-50 border border-rose-100 rounded-full animate-pulse">
                  {alerts.length} {alerts.length === 1 ? 'pendência' : 'pendências'}
                </span>
              </div>

              {/* Filtros de Alertas */}
              <div className="px-5 py-3 border-b border-slate-100 flex items-center gap-2 bg-slate-50/30">
                <button
                  onClick={() => setAlertFilter('all')}
                  className={`px-3 py-1 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                    alertFilter === 'all'
                      ? 'bg-slate-900 text-white'
                      : 'text-slate-600 hover:bg-slate-100 bg-transparent'
                  }`}
                >
                  Todos ({alerts.length})
                </button>
                <button
                  onClick={() => setAlertFilter('pending_signature')}
                  className={`px-3 py-1 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                    alertFilter === 'pending_signature'
                      ? 'bg-amber-100 text-amber-800 border border-amber-200'
                      : 'text-slate-600 hover:bg-slate-100 bg-transparent'
                  }`}
                >
                  Assinaturas Atrasadas (&gt;5d) ({alerts.filter(a => a.type === 'pending_signature').length})
                </button>
                <button
                  onClick={() => setAlertFilter('expiry')}
                  className={`px-3 py-1 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                    alertFilter === 'expiry'
                      ? 'bg-rose-100 text-rose-800 border border-rose-200'
                      : 'text-slate-600 hover:bg-slate-100 bg-transparent'
                  }`}
                >
                  TCEs Próximos a Vencer ({alerts.filter(a => a.type === 'expiry').length})
                </button>
              </div>

              <div className="p-4 space-y-3 max-h-[380px] overflow-y-auto">
                {toastMessage && (
                  <div className="bg-emerald-50 text-emerald-800 border border-emerald-100 p-3 rounded-lg text-xs font-semibold flex items-center gap-2 animate-fade-in mb-2">
                    <CheckCircle2 size={16} className="text-emerald-600 shrink-0 animate-bounce" />
                    <span>{toastMessage}</span>
                  </div>
                )}

                {filteredAlerts.length > 0 ? (
                  filteredAlerts.map((alert) => (
                    <div
                      key={alert.id}
                      className={`p-3.5 rounded-lg border flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 transition-all duration-200 ${
                        alert.severity === 'high'
                          ? 'bg-rose-50/40 border-rose-100 hover:bg-rose-50/70'
                          : alert.severity === 'medium'
                          ? 'bg-amber-50/30 border-amber-100 hover:bg-amber-50/60'
                          : 'bg-blue-50/20 border-blue-100 hover:bg-blue-50/40'
                      }`}
                    >
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className={`px-2 py-0.5 text-[8px] font-black tracking-wider rounded uppercase ${
                            alert.type === 'pending_signature'
                              ? 'bg-amber-100 text-amber-850 border border-amber-200'
                              : 'bg-rose-100 text-rose-850 border border-rose-100'
                          }`}>
                            {alert.type === 'pending_signature' ? 'Assinatura Pendente' : 'Alerta de Vigência'}
                          </span>
                          <span className="text-[10px] font-mono font-bold text-slate-500 bg-slate-100 px-1.5 py-0.5 rounded">
                            {alert.contractId}
                          </span>
                          {alert.severity === 'high' && (
                            <span className="px-1.5 py-0.5 text-[8px] font-bold text-rose-700 bg-rose-100 rounded inline-flex items-center gap-0.5 border border-rose-200">
                              ⚠️ Crítico
                            </span>
                          )}
                        </div>
                        <h4 className="font-bold text-slate-850 text-xs mt-1.5 leading-normal">
                          {alert.title}
                        </h4>
                        <p className="text-slate-500 text-[11px] mt-0.5 leading-relaxed">
                          {alert.message}
                        </p>
                        <div className="mt-2 flex items-center gap-x-3 text-[10px] text-slate-400 font-semibold">
                          <span className="flex items-center gap-1">
                            Estudante: <strong className="text-slate-600">{alert.candidateName}</strong>
                          </span>
                          <span className="w-1 h-1 rounded-full bg-slate-300" />
                          <span className="flex items-center gap-1">
                            Empresa: <strong className="text-slate-600">{alert.companyName}</strong>
                          </span>
                        </div>
                      </div>

                      <div className="flex sm:flex-col items-stretch sm:items-end justify-start gap-2 shrink-0">
                        {alert.type === 'pending_signature' ? (
                          <button
                            onClick={() => handleTriggerReminder(alert)}
                            disabled={loadingAlertId !== null}
                            className={`px-3 py-1.5 text-[10px] font-bold rounded-lg cursor-pointer text-center whitespace-nowrap transition-all flex items-center justify-center gap-1.5 ${
                              loadingAlertId === alert.id
                                ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                                : 'bg-amber-500 text-white hover:bg-amber-600 shadow-sm'
                            }`}
                          >
                            <RefreshCw size={12} className={loadingAlertId === alert.id ? 'animate-spin' : ''} />
                            Cobrar Partes
                          </button>
                        ) : (
                          <button
                            onClick={() => handleNotifyExpiry(alert)}
                            disabled={loadingAlertId !== null}
                            className={`px-3 py-1.5 text-[10px] font-bold rounded-lg cursor-pointer text-center whitespace-nowrap transition-all flex items-center justify-center gap-1.5 ${
                              loadingAlertId === alert.id
                                ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                                : 'bg-slate-900 text-white hover:bg-slate-800 shadow-sm'
                            }`}
                          >
                            <RefreshCw size={12} className={loadingAlertId === alert.id ? 'animate-spin' : ''} />
                            Iniciar Renovação
                          </button>
                        )}
                        
                        <Link
                          href="/backoffice/contratos"
                          className="px-3 py-1.5 text-[10px] font-bold text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 rounded-lg text-center hover:border-slate-300 shadow-sm transition-colors"
                        >
                          Analisar Minuta
                        </Link>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8 bg-slate-50/50 rounded-lg border border-slate-100 border-dashed">
                    <p className="text-slate-400 text-xs font-semibold">Tudo sob controle! Nenhum alerta operacional para esta seção.</p>
                  </div>
                )}
              </div>
            </div>

            {/* Live Operational Registers Logs */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col h-full animate-fade-in">
               <div className="p-5 border-b border-slate-100 flex items-center justify-between">
                  <h3 className="font-bold text-slate-800 text-sm flex items-center gap-2">
                     <Clock className="text-blue-500" size={18} />
                     Registro de Auditoria & Atividades Recentes
                  </h3>
               </div>
               <div className="flex-1 overflow-x-auto border-t border-slate-50">
                  <table className="w-full text-left text-sm whitespace-nowrap">
                     <thead className="bg-slate-50 text-slate-500 border-b border-slate-150">
                        <tr>
                           <th className="px-5 py-3 font-bold uppercase text-[9px] tracking-wider">Ação / Tipo</th>
                           <th className="px-5 py-3 font-bold uppercase text-[9px] tracking-wider">Histórico / Descrição</th>
                           <th className="px-5 py-3 font-bold uppercase text-[9px] tracking-wider text-center">Registrado Em</th>
                           <th className="px-5 py-3 font-bold uppercase text-[9px] tracking-wider text-right">Agente</th>
                        </tr>
                     </thead>
                     <tbody className="divide-y divide-slate-100 text-xs">
                        {logs.length > 0 ? (
                           logs.map((log) => (
                              <tr key={log.id} className="hover:bg-slate-50/55 transition-colors">
                                 <td className="px-5 py-3">
                                    <span className={`px-2 py-0.5 text-[8px] font-black rounded uppercase border ${
                                       log.type.includes('Cadastro') || log.type.includes('Nova') ? 'bg-amber-50 text-amber-800 border-amber-200' :
                                       log.type.includes('Candidatura') ? 'bg-blue-50 text-blue-800 border-blue-200' :
                                       log.type.includes('Contratação') || log.type.includes('Alteração') ? 'bg-emerald-50 text-emerald-800 border-emerald-200' :
                                       log.type.includes('Notificação') || log.type.includes('Assinatura') || log.type.includes('Cobrança') || log.type.includes('Renovação') ? 'bg-rose-50 text-rose-800 border-rose-250' :
                                       'bg-slate-50 text-slate-800 border-slate-200'
                                    }`}>
                                       {log.type}
                                    </span>
                                 </td>
                                 <td className="px-5 py-3 font-semibold text-slate-700 whitespace-normal max-w-sm leading-relaxed">{log.description}</td>
                                 <td className="px-5 py-3 text-slate-400 text-center font-mono">{log.date}</td>
                                 <td className="px-5 py-3 text-right text-slate-500 font-medium">{log.operator}</td>
                              </tr>
                           ))
                        ) : (
                           <tr>
                              <td colSpan={4} className="text-center py-6 text-slate-400 italic">Nenhum evento auditado.</td>
                           </tr>
                        )}
                     </tbody>
                  </table>
               </div>
            </div>
         </div>

         {/* Sideline commands shortcuts */}
         <div className="space-y-6">
            <div className="bg-slate-900 rounded-xl p-5 text-white shadow-xl flex flex-col h-full border border-slate-800 animate-fade-in">
               <h3 className="font-bold text-xs mb-4 uppercase tracking-widest text-slate-400">Polo de Comando Rápido</h3>
               <div className="space-y-2 flex-1">
                  <Link href="/backoffice/curriculos" className="flex items-center justify-between p-3.5 rounded-lg bg-slate-800 hover:bg-slate-750 transition-colors border border-slate-800 hover:border-slate-700">
                     <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded flex items-center justify-center bg-slate-700 text-blue-400">
                           <Users size={16} />
                        </div>
                        <span className="text-sm font-semibold">Analisar Candidatos</span>
                     </div>
                  </Link>
                  <Link href="/backoffice/vagas" className="flex items-center justify-between p-3.5 rounded-lg bg-slate-800 hover:bg-slate-750 transition-colors border border-slate-800 hover:border-slate-700">
                     <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded flex items-center justify-center bg-slate-700 text-amber-400">
                           <Briefcase size={16} />
                        </div>
                        <span className="text-sm font-semibold">Publicar Vaga de Empresa</span>
                     </div>
                  </Link>
                  <Link href="/backoffice/contratos" className="flex items-center justify-between p-3.5 rounded-lg bg-slate-800 hover:bg-slate-750 transition-colors border border-slate-800 hover:border-slate-700">
                     <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded flex items-center justify-center bg-slate-700 text-emerald-400">
                           <FileSignature size={16} />
                        </div>
                        <span className="text-sm font-semibold">Análise de Contratos</span>
                     </div>
                  </Link>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
}
