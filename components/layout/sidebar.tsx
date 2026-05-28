'use client';

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import {
  Briefcase, FileText, Users, Building, Settings, LayoutDashboard, Search, FileSignature, GraduationCap, Shield, ChevronLeft, ChevronRight
} from "lucide-react";
import { cn } from "@/lib/utils";

const getNavigation = (pathname: string) => {
  if (pathname.startsWith('/candidato')) {
    return [
      {
        title: 'Área do Candidato',
        items: [
          { name: 'Meu Painel', href: '/candidato', icon: LayoutDashboard },
          { name: 'Meu Currículo', href: '/candidato/curriculo', icon: FileText },
          { name: 'Vagas', href: '/candidato/vagas', icon: Briefcase },
          { name: 'Minhas Candidaturas', href: '/candidato/candidaturas', icon: Search },
          { name: 'Configurações', href: '/candidato/configuracoes', icon: Settings },
        ]
      }
    ];
  }
  if (pathname.startsWith('/empresa')) {
    return [
      {
        title: 'Gestão de Vagas',
        items: [
          { name: 'Visão Geral', href: '/empresa', icon: LayoutDashboard },
          { name: 'Minhas Vagas', href: '/empresa/vagas', icon: Briefcase },
        ]
      },
      {
        title: 'Acompanhamento',
        items: [
          { name: 'Candidatos', href: '/empresa/candidatos', icon: Users },
          { name: 'Contratos', href: '/empresa/contratos', icon: FileSignature },
        ]
      }
    ];
  }
  if (pathname.startsWith('/instituicao')) {
    return [
      {
        title: 'Gestão Escolar',
        items: [
          { name: 'Painel Institucional', href: '/instituicao', icon: LayoutDashboard },
          { name: 'Alunos Inscritos', href: '/instituicao/alunos', icon: Users },
          { name: 'Convênios', href: '/instituicao/convenios', icon: FileSignature },
        ]
      }
    ];
  }
  // Default to INOVA Backoffice
  return [
    {
      title: 'Operacional',
      items: [
        { name: 'Dashboard', href: '/backoffice', icon: LayoutDashboard },
        { name: 'Banco de Currículos', href: '/backoffice/curriculos', icon: Search },
        { name: 'Gestão de Vagas', href: '/backoffice/vagas', icon: Briefcase },
        { name: 'Contratos e Termos', href: '/backoffice/contratos', icon: FileSignature },
      ]
    },
    {
      title: 'Cadastros Base',
      items: [
        { name: 'Empresas', href: '/backoffice/empresas', icon: Building },
        { name: 'Instituições de Ensino', href: '/backoffice/instituicoes', icon: GraduationCap },
      ]
    },
    {
      title: 'Gestão de Usuários',
      items: [
        { name: 'Visão Geral', href: '/backoffice/usuarios', icon: Users },
        { name: 'Estudantes', href: '/backoffice/usuarios/estudantes', icon: Users },
        { name: 'Empresas', href: '/backoffice/usuarios/empresas', icon: Building },
        { name: 'Instituições', href: '/backoffice/usuarios/instituicoes', icon: GraduationCap },
        { name: 'Gestores', href: '/backoffice/usuarios/gestores', icon: Shield },
      ]
    },
    {
      title: 'Sistema',
      items: [
        { name: 'Configurações', href: '/backoffice/configuracoes', icon: Settings },
      ]
    }
  ];
}

export default function Sidebar() {
  const pathname = usePathname() || '';
  const navigationGroups = getNavigation(pathname);
  const [isCollapsed, setIsCollapsed] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem("sidebar-collapsed") === "true";
    }
    return false;
  });

  const handleToggle = () => {
    const nextVal = !isCollapsed;
    setIsCollapsed(nextVal);
    if (typeof window !== 'undefined') {
      localStorage.setItem("sidebar-collapsed", String(nextVal));
    }
  };

  return (
    <div 
      className={cn(
        "hidden md:flex flex-col bg-slate-900 border-r border-slate-800 text-white shrink-0 transition-all duration-300 ease-in-out relative",
        isCollapsed ? "w-16" : "w-64"
      )}
    >
      {/* Floating Toggle Icon in the white part */}
      <button
        type="button"
        onClick={handleToggle}
        title={isCollapsed ? "Expandir Menu" : "Recolher Menu"}
        className="absolute top-4 -right-3.5 z-[99] w-7 h-7 bg-white rounded-full border border-slate-200 shadow-md hover:shadow-lg transition-all flex items-center justify-center text-slate-700 hover:text-orange-600 hover:scale-105 cursor-pointer focus:outline-none"
      >
        {isCollapsed ? (
          <ChevronRight size={14} className="stroke-[3px]" />
        ) : (
          <ChevronLeft size={14} className="stroke-[3px]" />
        )}
      </button>

      {/* Header Logo section */}
      <div className={cn("border-b border-slate-800 shrink-0 transition-all duration-300 overflow-hidden", isCollapsed ? "p-4 flex justify-center" : "p-6")}>
        <div className="flex items-center gap-3">
          <svg viewBox="0 0 100 100" className="w-8 h-8 shrink-0">
             <path d="M50 20C40 20 30 25 30 35C30 36 32 37 32 37C32 37 30 28 40 25C48 23 55 30 50 38C45 46 35 48 25 45C15 42 20 30 20 30C20 30 18 35 25 40C33 46 45 40 45 30C45 22 55 20 50 20Z" fill="#eab308" />
             <path d="M70 40C75 30 70 20 60 20C55 20 50 25 50 25C50 25 58 20 65 25C72 30 70 42 63 48C56 54 45 52 42 45C39 38 45 30 45 30C45 30 40 38 45 45C50 52 60 52 65 45C70 38 70 40 70 40Z" fill="#f97316" />
             <path d="M50 80C60 80 70 75 70 65C70 64 68 63 68 63C68 63 70 72 60 75C52 77 45 70 50 62C55 54 65 52 75 55C85 58 80 70 80 70C80 70 82 65 75 60C67 54 55 60 55 70C55 78 45 80 50 80Z" fill="#3b82f6" />
             <circle cx="28" cy="25" r="5" fill="#eab308" />
             <circle cx="72" cy="25" r="5" fill="#f97316" />
             <circle cx="50" cy="85" r="5" fill="#3b82f6" />
          </svg>
          {!isCollapsed && (
            <div className="flex flex-col animate-fade-in whitespace-nowrap">
              <span className="text-[10px] uppercase font-bold text-orange-500 tracking-[0.2em] leading-none mb-0.5">Instituto</span>
              <span className="text-xl font-bold text-orange-500 tracking-tight leading-none">INOVA</span>
            </div>
          )}
        </div>
        {!isCollapsed && (
          <p className="text-[9px] uppercase tracking-widest text-slate-400 font-semibold mt-3 animate-fade-in whitespace-nowrap">Intermediação de Talentos</p>
        )}
      </div>

      {/* Navigation items section */}
      <div className="flex-1 overflow-y-auto py-4 custom-sidebar-scroll select-none">
        {navigationGroups.map((group, groupIdx) => (
          <div key={groupIdx} className={cn("transition-all duration-300", isCollapsed ? "px-2 mb-4" : "px-4 mb-6")}>
            {!isCollapsed ? (
              <p className="text-[11px] uppercase text-slate-500 font-bold mb-2 tracking-widest truncate">{group.title}</p>
            ) : (
              <div className="h-px bg-slate-850/60 my-2 mx-1" />
            )}
            <div className="flex flex-col space-y-1">
              {group.items.map((item) => {
                const isActive = pathname === item.href || (item.href !== '/candidato' && item.href !== '/backoffice' && pathname.startsWith(item.href + '/'));
                const Icon = item.icon;
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    title={isCollapsed ? item.name : undefined}
                    className={cn(
                      "flex items-center transition-all duration-200 rounded-md relative group",
                      isCollapsed 
                        ? "justify-center p-2.5 text-sm" 
                        : "gap-3 px-3 py-2 text-sm",
                      isActive
                        ? "bg-blue-600 font-medium text-white"
                        : "text-slate-400 hover:text-white hover:bg-slate-800/40"
                    )}
                  >
                    <Icon className={cn("w-4 h-4 shrink-0", isActive ? "text-blue-200" : "text-slate-400")} />
                    {!isCollapsed && <span className="truncate">{item.name}</span>}
                    {isCollapsed && (
                      <span className="absolute left-14 bg-slate-950 text-white text-[11px] p-2 rounded-md shadow-lg font-semibold pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-[99]">
                        {item.name}
                      </span>
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Quick Access developer resources (hidden when collapsed to look premium) */}
      {!isCollapsed && (
        <div className="p-4 border-t border-slate-800 shrink-0 select-none animate-fade-in">
           <div className="text-[10px] uppercase text-slate-500 font-bold mb-2 tracking-widest">Acesso Rápido Dev</div>
           <div className="flex flex-col mb-4 space-y-1">
             <Link href="/candidato" className="flex items-center gap-3 px-3 py-1.5 text-slate-400 hover:text-white text-[11px] transition-colors hover:bg-slate-800/20 rounded">- Candidato</Link>
             <Link href="/empresa" className="flex items-center gap-3 px-3 py-1.5 text-slate-400 hover:text-white text-[11px] transition-colors hover:bg-slate-800/20 rounded">- Empresa</Link>
             <Link href="/instituicao" className="flex items-center gap-3 px-3 py-1.5 text-slate-400 hover:text-white text-[11px] transition-colors hover:bg-slate-800/20 rounded">- Instituição</Link>
             <Link href="/backoffice" className="flex items-center gap-3 px-3 py-1.5 text-slate-400 hover:text-white text-[11px] transition-colors hover:bg-slate-800/20 rounded">- Backoffice</Link>
             <Link href="/login" className="flex items-center gap-3 px-3 py-1.5 text-slate-400 hover:text-white text-[11px] transition-colors hover:bg-slate-800/20 rounded">- Sair</Link>
           </div>
        </div>
      )}

      {/* Profile / Admin Box info */}
      <div className={cn("border-t border-slate-800 shrink-0 transition-all duration-300", isCollapsed ? "p-3 flex justify-center" : "p-4")}>
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-slate-700 hover:bg-slate-650 flex items-center justify-center text-xs font-bold text-white shrink-0 shadow-inner">
            AD
          </div>
          {!isCollapsed && (
            <div className="overflow-hidden animate-fade-in">
              <p className="text-xs font-semibold truncate text-white leading-tight">Admin Backoffice</p>
              <p className="text-[10px] text-slate-400 truncate leading-none mt-1">Equipe Interna</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
