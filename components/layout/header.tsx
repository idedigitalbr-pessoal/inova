'use client';

import { Bell, Menu, AlertTriangle, Clock, ChevronRight, FileSignature } from "lucide-react";
import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { getBackofficeNotifications, BackofficeAlert } from '@/lib/db';
import Breadcrumb from "./breadcrumb";

export default function Header() {
  const pathname = usePathname() || '';
  const [alerts, setAlerts] = useState<BackofficeAlert[]>(() => {
    if (typeof window !== 'undefined' && window.location.pathname.startsWith('/backoffice')) {
      return getBackofficeNotifications();
    }
    return [];
  });
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const isBackSelected = pathname.startsWith('/backoffice');

    const loadNotifications = () => {
      if (isBackSelected) {
        setAlerts(getBackofficeNotifications());
      } else {
        setAlerts([]);
      }
    };

    // Defer path-change state updates to the next microtask/tick to bypass synchronous rendering bottlenecks
    const timer = setTimeout(() => {
      loadNotifications();
    }, 0);

    window.addEventListener('inova_db_updated', loadNotifications);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('inova_db_updated', loadNotifications);
    };
  }, [pathname]);

  // Click outside close handler
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 shrink-0 relative z-50">
      <div className="flex items-center">
        <button className="md:hidden text-slate-500 hover:text-slate-700 mr-4 cursor-pointer">
          <Menu size={20} />
        </button>
        <Breadcrumb />
      </div>

      <div className="flex items-center gap-4" ref={dropdownRef}>
        <div className="relative">
          <button
            onClick={() => setIsOpen(!isOpen)}
            title="Alertas & Notificações"
            className="relative p-1.5 rounded-full text-slate-400 hover:text-slate-600 focus:text-slate-800 hover:bg-slate-50 transition-colors focus:outline-none cursor-pointer flex items-center justify-center border border-transparent hover:border-slate-100"
          >
            <Bell className="w-5 h-5" />
            {alerts.length > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-rose-600 text-[9px] font-black text-white rounded-full flex items-center justify-center border border-white animate-pulse">
                {alerts.length}
              </span>
            )}
          </button>

          {/* Floater notifications dropdown menu */}
          {isOpen && (
            <div className="absolute right-0 mt-2.5 w-80 sm:w-96 bg-white rounded-xl border border-slate-200 shadow-xl overflow-hidden animate-fade-in z-[999]">
              <div className="p-4 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-slate-800 text-xs">Avisos Operacionais do Backoffice</h4>
                  <p className="text-[10px] text-slate-500 mt-0.5">Pendências ativas regulamentares de TCEs</p>
                </div>
                {alerts.length > 0 && (
                  <span className="px-2 py-0.5 text-[10px] font-bold text-rose-700 bg-rose-50 border border-rose-100 rounded">
                    {alerts.length} Críticos
                  </span>
                )}
              </div>

              <div className="max-h-72 overflow-y-auto divide-y divide-slate-100">
                {alerts.length > 0 ? (
                  alerts.map((alert) => (
                    <Link
                      key={alert.id}
                      href="/backoffice/contratos"
                      onClick={() => setIsOpen(false)}
                      className="p-4 flex gap-3 hover:bg-slate-50/70 transition-colors cursor-pointer group text-left"
                    >
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                        alert.type === 'pending_signature'
                          ? 'bg-amber-50 text-amber-600 border border-amber-100'
                          : 'bg-rose-50 text-rose-600 border border-rose-100'
                      }`}>
                        {alert.type === 'pending_signature' ? (
                          <FileSignature size={14} />
                        ) : (
                          <AlertTriangle size={14} />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-1">
                          <span className="text-[10px] font-bold text-slate-400 font-mono">
                            {alert.contractId}
                          </span>
                          <span className="text-[9px] text-slate-400 font-medium">
                            {alert.type === 'pending_signature' ? `${alert.daysDiff}d pendente` : 'vencendo'}
                          </span>
                        </div>
                        <p className="text-xs font-bold text-slate-800 truncate group-hover:text-blue-600 transition-colors mt-0.5">
                          {alert.title}
                        </p>
                        <p className="text-[10px] text-slate-500 line-clamp-2 leading-relaxed mt-0.5">
                          {alert.message}
                        </p>
                        <p className="text-[9px] text-slate-400 mt-1">
                          Estudante: <strong className="text-slate-600 font-medium">{alert.candidateName}</strong>
                        </p>
                      </div>
                    </Link>
                  ))
                ) : (
                  <div className="p-8 text-center text-slate-400 italic text-xs">
                    Nenhum alerta pendente no momento. Bom trabalho!
                  </div>
                )}
              </div>

              <div className="p-3 bg-slate-50 border-t border-slate-100 text-center">
                <Link
                  href="/backoffice/contratos"
                  onClick={() => setIsOpen(false)}
                  className="inline-flex items-center justify-center gap-1 text-[11px] font-bold text-slate-700 hover:text-slate-900 transition-colors cursor-pointer"
                >
                  Ver Central de Contratos
                  <ChevronRight size={13} className="stroke-[2.5]" />
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
