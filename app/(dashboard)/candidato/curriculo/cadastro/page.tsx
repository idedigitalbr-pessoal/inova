import { MultiStepForm } from "@/components/curriculo/multi-step-form";

export default function CadastroCurriculoPage() {
  return (
    <div className="flex flex-col gap-6 h-full w-full max-w-5xl mx-auto">
      <header className="shrink-0 mb-2">
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Cadastro de Currículo</h1>
        <p className="text-slate-500 mt-1">Preencha as etapas para criar sua identidade no sistema. Lembre-se: é permitido 1 currículo por conta.</p>
      </header>
      
      <MultiStepForm />
    </div>
  );
}
