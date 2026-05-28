"use client";

import { useState, useEffect } from "react";
import {
  Check,
  ChevronRight,
  ChevronLeft,
  Save,
  Plus,
  Trash2,
} from "lucide-react";
import { useRouter } from "next/navigation";
import {
  getCandidateByCpf,
  updateCandidateResume,
  Candidate,
  getInstitutions,
  Institution,
} from "@/lib/db";

const STEPS = [
  { id: 1, name: "Dados Pessoais" },
  { id: 2, name: "Endereço" },
  { id: 3, name: "Perfil e Objetivo" },
  { id: 4, name: "Formação Acadêmica" },
  { id: 5, name: "Idiomas e Cursos" },
  { id: 6, name: "Experiência" },
  { id: 7, name: "Revisão" },
];

export function MultiStepForm() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);

  // State for all fields
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [cpf, setCpf] = useState("");
  const [rg, setRg] = useState("");
  const [cnh, setCnh] = useState("");
  const [birthDate, setBirthDate] = useState("");
  const [age, setAge] = useState(19);
  const [gender, setGender] = useState("Masculino");
  const [maritalStatus, setMaritalStatus] = useState("Solteiro(a)");
  const [deficiency, setDeficiency] = useState("Nenhuma");

  const [cep, setCep] = useState("");
  const [address, setAddress] = useState("");
  const [number, setNumber] = useState("");
  const [complement, setComplement] = useState("");
  const [neighborhood, setNeighborhood] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("SP");

  const [objective, setObjective] = useState("");
  const [type, setType] = useState<"aprendiz" | "estagio" | "ambos">("ambos");
  const [currentInstitution, setCurrentInstitution] = useState("");

  const [education, setEducation] = useState<Candidate["education"]>([]);
  const [languages, setLanguages] = useState<string[]>([]);
  const [courses, setCourses] = useState<string[]>([]);
  const [experiences, setExperiences] = useState<Candidate["experiences"]>([]);

  // Temporary item fields for list builders
  const [tempInstitution, setTempInstitution] = useState("");
  const [tempCourseName, setTempCourseName] = useState("");
  const [tempLevel, setTempLevel] = useState("Ensino Médio");
  const [tempStatus, setTempStatus] = useState("Cursando");
  const [tempPeriod, setTempPeriod] = useState("");
  const [tempConclusion, setTempConclusion] = useState("");
  const [tempShift, setTempShift] = useState("Manhã");
  const [tempModality, setTempModality] = useState("Presencial");

  const [tempLanguageName, setTempLanguageName] = useState("Inglês");
  const [tempLanguageLevel, setTempLanguageLevel] = useState("Básico");
  const [tempCourseId, setTempCourseId] = useState("");

  const [tempCompany, setTempCompany] = useState("");
  const [tempRole, setTempRole] = useState("");
  const [tempCurrent, setTempCurrent] = useState(false);
  const [tempDuration, setTempDuration] = useState("");
  const [tempStartDateExp, setTempStartDateExp] = useState("");
  const [tempEndDateExp, setTempEndDateExp] = useState("");
  const [tempAreaExp, setTempAreaExp] = useState("");
  const [tempDescExp, setTempDescExp] = useState("");

  const [institutions, setInstitutions] = useState<Institution[]>(() => {
    // Only run on client side to avoid hydration mismatch if needed, but getInstitutions is sync
    try {
      return getInstitutions();
    } catch {
      return [];
    }
  });

  // Load existing profile (Marcos) on mount
  useEffect(() => {
    const existing = getCandidateByCpf("234.567.890-11");
    if (existing) {
      setTimeout(() => {
        setName(existing.name);
        setCpf(existing.cpf);
        setRg(existing.rg || "");
        setCnh(existing.cnh || "");
        setEmail(existing.email);
        setPhone(existing.phone);
        setWhatsapp(existing.whatsapp || "");
        setBirthDate(existing.birthDate || "2007-05-14");
        setAge(existing.age || 19);
        setGender(existing.gender || "Masculino");
        setMaritalStatus(existing.maritalStatus || "Solteiro(a)");
        setDeficiency(existing.deficiency || "Nenhuma");

        setCep(existing.cep || "05423-010");
        setAddress(existing.address || "Avenida Rebouças");
        setNumber(existing.number || "4320");
        setComplement(existing.complement || "");
        setNeighborhood(existing.neighborhood || "Pinheiros");
        setCity(existing.city || "São Paulo");
        setState(existing.state || "SP");

        setObjective(existing.objective || "");
        setType(existing.type || "ambos");
        setCurrentInstitution(existing.currentInstitution || "");

        setEducation(existing.education || []);
        setLanguages(existing.languages || []);
        setCourses(existing.courses || []);
        setExperiences(existing.experiences || []);
      }, 0);
    }
  }, []);

  const nextStep = () =>
    setCurrentStep((prev) => Math.min(prev + 1, STEPS.length));
  const prevStep = () => setCurrentStep((prev) => Math.max(prev - 1, 1));

  // Step item management helpers
  const handleAddEducation = () => {
    if (!tempInstitution) return;

    // Check if what they typed matches a known institution by ID or name
    const knownInst = institutions.find(
      (inst) =>
        inst.id === tempInstitution ||
        inst.name.toLowerCase() === tempInstitution.toLowerCase(),
    );

    setEducation([
      ...education,
      {
        institution: knownInst ? knownInst.name : tempInstitution,
        institutionId: knownInst ? knownInst.id : undefined,
        name: tempCourseName,
        level: tempLevel,
        status: tempStatus,
        period: tempPeriod,
        conclusion: tempConclusion,
        shift: tempShift,
        modality: tempModality,
      },
    ]);
    setTempInstitution("");
    setTempCourseName("");
    setTempPeriod("");
    setTempConclusion("");
  };

  const handleRemoveEducation = (index: number) => {
    setEducation(education.filter((_, i) => i !== index));
  };

  const handleAddLanguage = () => {
    const combined = `${tempLanguageName} - ${tempLanguageLevel}`;
    if (!languages.includes(combined)) {
      setLanguages([...languages, combined]);
    }
  };

  const handleRemoveLanguage = (lang: string) => {
    setLanguages(languages.filter((l) => l !== lang));
  };

  const PREDEFINED_COURSES = [
    "Pacote Office Básico",
    "Pacote Office Intermediário",
    "Excel Avançado",
    "Introdução à Programação",
    "Finanças Pessoais",
    "Atendimento ao Público",
    "Assistente Administrativo",
    "Logística Integrada",
    "Inglês Extracurricular",
    "Marketing Digital",
  ];

  const handleAddCourse = () => {
    if (!tempCourseId) return;
    if (!courses.includes(tempCourseId)) {
      setCourses([...courses, tempCourseId]);
    }
    setTempCourseId("");
  };

  const handleRemoveCourse = (course: string) => {
    setCourses(courses.filter((c) => c !== course));
  };

  const handleAddExperience = () => {
    if (!tempCompany || !tempRole) return;
    setExperiences([
      ...experiences,
      {
        company: tempCompany,
        role: tempRole,
        current: tempCurrent,
        duration: tempCurrent ? "Trabalho Atual" : tempDuration,
        startDate: tempStartDateExp,
        endDate: tempEndDateExp,
        area: tempAreaExp,
        description: tempDescExp,
      },
    ]);
    setTempCompany("");
    setTempRole("");
    setTempCurrent(false);
    setTempDuration("");
    setTempStartDateExp("");
    setTempEndDateExp("");
    setTempAreaExp("");
    setTempDescExp("");
  };

  const handleRemoveExperience = (index: number) => {
    setExperiences(experiences.filter((_, i) => i !== index));
  };

  const submitForm = () => {
    // Compile and save candidate data
    updateCandidateResume({
      cpf: cpf || "123.456.789-00", // using state or mock
      rg,
      cnh,
      name,
      email,
      phone,
      whatsapp,
      birthDate,
      age: Number(age),
      gender,
      maritalStatus,
      deficiency,
      cep,
      address,
      number,
      complement,
      neighborhood,
      city,
      state,
      objective,
      type,
      currentInstitution,
      education,
      languages,
      courses,
      experiences,
    });

    router.push("/candidato/curriculo");
  };

  return (
    <div className="flex flex-col lg:flex-row gap-8 items-start w-full">
      {/* Sidebar Stepper */}
      <div className="w-full lg:w-64 shrink-0">
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
          <h3 className="text-sm font-semibold text-slate-800 mb-4 uppercase tracking-wider">
            Progresso
          </h3>
          <div className="space-y-4">
            {STEPS.map((step) => {
              const isCompleted = currentStep > step.id;
              const isCurrent = currentStep === step.id;

              return (
                <button
                  key={step.id}
                  onClick={() => setCurrentStep(step.id)}
                  className="flex items-center gap-3 w-full text-left focus:outline-none"
                >
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold border-2 transition-colors shrink-0 ${
                      isCompleted
                        ? "bg-emerald-500 border-emerald-500 text-white"
                        : isCurrent
                          ? "bg-blue-600 border-blue-600 text-white"
                          : "bg-slate-50 border-slate-200 text-slate-400"
                    }`}
                  >
                    {isCompleted ? <Check size={16} /> : step.id}
                  </div>
                  <span
                    className={`text-sm font-medium ${isCurrent ? "text-blue-700 font-bold" : isCompleted ? "text-slate-700" : "text-slate-400"}`}
                  >
                    {step.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Form Area */}
      <div className="flex-1 w-full bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col min-h-[500px]">
        {/* Form Body */}
        <div className="p-6 md:p-8 flex-1">
          <div className="mb-6 border-b border-slate-100 pb-4">
            <h2 className="text-xl font-bold text-slate-900">
              {STEPS[currentStep - 1].name}
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              Preencha as informações para esta etapa para avançar.
            </p>
          </div>

          <div className="space-y-6">
            {currentStep === 1 && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                <div className="md:col-span-2 lg:col-span-3 mb-2 flex gap-4">
                  <label
                    className={`flex items-center gap-2 p-3 border rounded-lg cursor-pointer transition-colors ${type === "aprendiz" || type === "ambos" ? "border-purple-600 bg-purple-50 ring-1 ring-purple-600" : "border-slate-300 hover:bg-slate-50"}`}
                  >
                    <input
                      type="radio"
                      name="objective"
                      checked={type === "aprendiz" || type === "ambos"}
                      onChange={() => setType("aprendiz")}
                      className="w-4 h-4"
                    />
                    <span className="font-bold text-sm text-slate-800">
                      Jovem Aprendiz
                    </span>
                  </label>
                  <label
                    className={`flex items-center gap-2 p-3 border rounded-lg cursor-pointer transition-colors ${type === "estagio" ? "border-purple-600 bg-purple-50 ring-1 ring-purple-600" : "border-slate-300 hover:bg-slate-50"}`}
                  >
                    <input
                      type="radio"
                      name="objective"
                      checked={type === "estagio"}
                      onChange={() => setType("estagio")}
                      className="w-4 h-4"
                    />
                    <span className="font-bold text-sm text-slate-800">
                      Estágio
                    </span>
                  </label>
                </div>
                <div className="md:col-span-2 lg:col-span-3">
                  <label className="block text-sm font-semibold text-slate-700 mb-1">
                    Nome Completo
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-600 outline-none"
                    placeholder="João da Silva"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">
                    CPF
                  </label>
                  <input
                    type="text"
                    value={cpf}
                    onChange={(e) => setCpf(e.target.value)}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-600 outline-none"
                    placeholder="000.000.000-00"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">
                    RG
                  </label>
                  <input
                    type="text"
                    value={rg}
                    onChange={(e) => setRg(e.target.value)}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-600 outline-none"
                    placeholder="00.000.000-X"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">
                    CNH (se houver)
                  </label>
                  <input
                    type="text"
                    value={cnh}
                    onChange={(e) => setCnh(e.target.value)}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-600 outline-none"
                    placeholder="Número da CNH"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">
                    Estado Civil
                  </label>
                  <select
                    value={maritalStatus}
                    onChange={(e) => setMaritalStatus(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white outline-none focus:ring-2 focus:ring-blue-600"
                  >
                    <option value="Solteiro(a)">Solteiro(a)</option>
                    <option value="Casado(a)">Casado(a)</option>
                    <option value="Divorciado(a)">Divorciado(a)</option>
                    <option value="Viúvo(a)">Viúvo(a)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">
                    Gênero
                  </label>
                  <select
                    value={gender}
                    onChange={(e) => setGender(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white outline-none focus:ring-2 focus:ring-blue-600"
                  >
                    <option value="Masculino">Masculino</option>
                    <option value="Feminino">Feminino</option>
                    <option value="Não-binário">Não-binário</option>
                    <option value="Prefiro não declarar">
                      Prefiro não declarar
                    </option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">
                    Deficiência (se houver)
                  </label>
                  <input
                    type="text"
                    value={deficiency}
                    onChange={(e) => setDeficiency(e.target.value)}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-600 outline-none"
                    placeholder="Ex: Nenhuma, Física..."
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">
                    Data de Nascimento
                  </label>
                  <input
                    type="date"
                    value={birthDate}
                    onChange={(e) => {
                      setBirthDate(e.target.value);
                      if (e.target.value) {
                        const birthYear = new Date(
                          e.target.value,
                        ).getFullYear();
                        const currYear = new Date().getFullYear();
                        if (currYear - birthYear > 0)
                          setAge(currYear - birthYear);
                      }
                    }}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-600 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">
                    Idade
                  </label>
                  <input
                    type="number"
                    value={age}
                    onChange={(e) => setAge(Number(e.target.value))}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-600 outline-none"
                    placeholder="19"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">
                    E-mail
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-600 outline-none"
                    placeholder="exemplo@email.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">
                    Telefone Contato
                  </label>
                  <input
                    type="text"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-600 outline-none"
                    placeholder="(11) 98765-4321"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">
                    WhatsApp
                  </label>
                  <input
                    type="text"
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-600 outline-none"
                    placeholder="(11) 98765-4321"
                  />
                </div>
              </div>
            )}

            {currentStep === 2 && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    CEP
                  </label>
                  <input
                    type="text"
                    value={cep}
                    onChange={(e) => setCep(e.target.value)}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-600 outline-none"
                    placeholder="00000-000"
                  />
                </div>
                <div className="md:col-span-2 lg:col-span-2">
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Logradouro (Rua, Av.)
                  </label>
                  <input
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-600 outline-none"
                    placeholder="Avenida Paulista"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Número
                  </label>
                  <input
                    type="text"
                    value={number}
                    onChange={(e) => setNumber(e.target.value)}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-600 outline-none"
                    placeholder="100"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Complemento
                  </label>
                  <input
                    type="text"
                    value={complement}
                    onChange={(e) => setComplement(e.target.value)}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-600 outline-none"
                    placeholder="Ap 10, Bloco 2..."
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Bairro
                  </label>
                  <input
                    type="text"
                    value={neighborhood}
                    onChange={(e) => setNeighborhood(e.target.value)}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-600 outline-none"
                    placeholder="Centro"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Cidade
                  </label>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-600 outline-none"
                    placeholder="São Paulo"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Estado (UF)
                  </label>
                  <input
                    type="text"
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-600 outline-none"
                    placeholder="SP"
                  />
                </div>
              </div>
            )}

            {currentStep === 3 && (
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Instituição de Ensino Atual (Vínculo)
                  </label>
                  <select
                    value={currentInstitution}
                    onChange={(e) => setCurrentInstitution(e.target.value)}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg bg-white outline-none focus:ring-2 focus:ring-blue-600"
                  >
                    <option value="">Nenhuma / Outra</option>
                    {institutions.map((inst) => (
                      <option key={inst.id} value={inst.id}>
                        {inst.name} ({inst.city}/{inst.state})
                      </option>
                    ))}
                  </select>
                  <p className="text-xs text-slate-500 mt-2">
                    Selecione sua escola/faculdade se ela for parceira da INOVA para ter mais chances nas vagas.
                  </p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Resumo Profissional / Objetivo
                  </label>
                  <textarea
                    rows={6}
                    value={objective}
                    onChange={(e) => setObjective(e.target.value)}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-600 outline-none resize-none"
                    placeholder="Descreva brevemente seus objetivos profissionais, áreas de interesse e o que você busca na sua carreira..."
                  ></textarea>
                  <p className="text-xs text-slate-500 mt-2">
                    Dica: seja objetivo e cite as áreas de atuação (ex: Estágio em
                    Administração, Jovem Aprendiz Administrativo).
                  </p>
                </div>
              </div>
            )}

            {currentStep === 4 && (
              <div>
                {/* School List */}
                {education.length > 0 && (
                  <div className="mb-6 space-y-3">
                    <h4 className="text-sm font-bold text-slate-800 uppercase tracking-wider">
                      Formações Cadastradas
                    </h4>
                    {education.map((edu, index) => (
                      <div
                        key={index}
                        className="flex justify-between items-center bg-slate-50 border border-slate-200 p-3 rounded-lg text-sm"
                      >
                        <div>
                          <p className="font-bold text-slate-800">
                            {edu.level} - {edu.status}
                          </p>
                          <p className="text-slate-600">
                            {edu.institution}{" "}
                            {edu.period ? `(${edu.period})` : ""}
                          </p>
                        </div>
                        <button
                          onClick={() => handleRemoveEducation(index)}
                          className="text-red-500 hover:text-red-700 p-1.5 hover:bg-red-50 rounded transition-colors"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                <div className="border border-slate-200 rounded-lg p-5 bg-slate-50/50 mb-4">
                  <h4 className="font-bold text-slate-800 text-sm mb-3 uppercase tracking-wide">
                    Adicionar Formação
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="md:col-span-2">
                      <label className="block text-xs font-semibold text-slate-600 mb-1">
                        Nível de Ensino
                      </label>
                      <select
                        value={tempLevel}
                        onChange={(e) => setTempLevel(e.target.value)}
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white outline-none"
                      >
                        <option value="Ensino Fundamental">
                          Ensino Fundamental
                        </option>
                        <option value="Ensino Fundamental EJA">
                          Ensino Fundamental EJA
                        </option>
                        <option value="Ensino Médio">Ensino Médio</option>
                        <option value="Ensino Médio EJA">
                          Ensino Médio EJA
                        </option>
                        <option value="Ensino Profissionalizante">
                          Ensino Profissionalizante
                        </option>
                        <option value="Curso Técnico">Curso Técnico</option>
                        <option value="Pós-Técnico">Pós-Técnico</option>
                        <option value="Ensino Superior">Ensino Superior</option>
                        <option value="Pós-Graduação">Pós-Graduação</option>
                        <option value="Mestrado">Mestrado</option>
                        <option value="Doutorado">Doutorado</option>
                      </select>
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-xs font-semibold text-slate-600 mb-1">
                        Nome da Instituição
                      </label>
                      <input
                        type="text"
                        value={tempInstitution}
                        onChange={(e) => setTempInstitution(e.target.value)}
                        placeholder="Ex: Escola Estadual Professor João Cruz / USP / Fatec"
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white outline-none focus:ring-1 focus:ring-blue-500"
                      />
                    </div>
                    {((!tempLevel.includes("Fundamental") &&
                      !tempLevel.includes("Médio")) ||
                      tempLevel.includes("Técnico") ||
                      tempLevel.includes("Profissionalizante")) && (
                      <div className="md:col-span-2">
                        <label className="block text-xs font-semibold text-slate-600 mb-1">
                          Nome do Curso
                        </label>
                        <input
                          type="text"
                          value={tempCourseName}
                          onChange={(e) => setTempCourseName(e.target.value)}
                          placeholder="Ex: Administração, Logística, Engenharia..."
                          className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white outline-none focus:ring-1 focus:ring-blue-500"
                        />
                      </div>
                    )}
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1">
                        Situação / Status
                      </label>
                      <select
                        value={tempStatus}
                        onChange={(e) => setTempStatus(e.target.value)}
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white outline-none"
                      >
                        <option value="Cursando">Cursando</option>
                        <option value="Completo">Completo</option>
                        <option value="Incompleto Trancado">
                          Incompleto / Trancado
                        </option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1">
                        Série / Semestre
                      </label>
                      <input
                        type="text"
                        value={tempPeriod}
                        onChange={(e) => setTempPeriod(e.target.value)}
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white outline-none"
                        placeholder="Ex: 3º Ano ou 4º Semestre"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1">
                        Turno
                      </label>
                      <select
                        value={tempShift}
                        onChange={(e) => setTempShift(e.target.value)}
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white outline-none"
                      >
                        <option value="Manhã">Manhã</option>
                        <option value="Tarde">Tarde</option>
                        <option value="Noite">Noite</option>
                        <option value="Integral">Integral</option>
                        <option value="EAD">EAD / Livre</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1">
                        Modalidade
                      </label>
                      <select
                        value={tempModality}
                        onChange={(e) => setTempModality(e.target.value)}
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white outline-none"
                      >
                        <option value="Presencial">Presencial</option>
                        <option value="Híbrido">Híbrido</option>
                        <option value="EAD">EAD (À Distância)</option>
                      </select>
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-xs font-semibold text-slate-600 mb-1">
                        Data Previsão ou Conclusão
                      </label>
                      <input
                        type="month"
                        value={tempConclusion}
                        onChange={(e) => setTempConclusion(e.target.value)}
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white outline-none"
                      />
                    </div>
                  </div>
                  <div className="mt-4 flex justify-end">
                    <button
                      type="button"
                      onClick={handleAddEducation}
                      className="px-4 py-2 bg-slate-900 text-white rounded text-xs font-bold hover:bg-slate-800 transition-colors flex items-center gap-1"
                    >
                      <Plus size={14} /> Incluir Formação
                    </button>
                  </div>
                </div>
              </div>
            )}

            {currentStep === 5 && (
              <div className="space-y-6">
                <div>
                  <h4 className="font-bold text-slate-800 text-sm mb-3 uppercase tracking-wider">
                    Cursos Livres e Certificações
                  </h4>

                  {courses.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-4">
                      {courses.map((c, i) => (
                        <span
                          key={i}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-slate-100 text-slate-800 text-xs font-bold rounded-full"
                        >
                          {c}
                          <button
                            type="button"
                            onClick={() => handleRemoveCourse(c)}
                            className="text-red-500 hover:text-red-700 font-bold"
                          >
                            &times;
                          </button>
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="flex gap-2 max-w-md">
                    <select
                      value={tempCourseId}
                      onChange={(e) => setTempCourseId(e.target.value)}
                      className="flex-1 px-3 py-1.5 border border-slate-300 rounded-lg text-sm bg-white outline-none"
                    >
                      <option value="">Selecione o Curso...</option>
                      {PREDEFINED_COURSES.map((course) => (
                        <option key={course} value={course}>
                          {course}
                        </option>
                      ))}
                    </select>
                    <button
                      type="button"
                      onClick={handleAddCourse}
                      className="px-4 bg-slate-900 text-white font-bold rounded-lg text-xs"
                    >
                      + Adicionar
                    </button>
                  </div>
                </div>

                <hr className="border-slate-100" />

                <div>
                  <h4 className="font-bold text-slate-800 text-sm mb-3 uppercase tracking-wider">
                    Idiomas
                  </h4>

                  {languages.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-4">
                      {languages.map((l, i) => (
                        <span
                          key={i}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-blue-50 border border-blue-200 text-blue-800 text-xs font-bold rounded-full"
                        >
                          {l}
                          <button
                            type="button"
                            onClick={() => handleRemoveLanguage(l)}
                            className="text-red-500 hover:text-red-700 font-bold"
                          >
                            &times;
                          </button>
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="flex gap-2 max-w-md">
                    <select
                      value={tempLanguageName}
                      onChange={(e) => setTempLanguageName(e.target.value)}
                      className="flex-1 px-3 py-1.5 border border-slate-300 rounded-lg text-sm bg-white outline-none"
                    >
                      <option value="Inglês">Inglês</option>
                      <option value="Espanhol">Espanhol</option>
                      <option value="Francês">Francês</option>
                      <option value="Alemão">Alemão</option>
                      <option value="Italiano">Italiano</option>
                      <option value="Mandarim">Mandarim</option>
                      <option value="Libras">Libras</option>
                    </select>
                    <select
                      value={tempLanguageLevel}
                      onChange={(e) => setTempLanguageLevel(e.target.value)}
                      className="w-32 px-3 py-1.5 border border-slate-300 rounded-lg text-sm bg-white outline-none"
                    >
                      <option value="Básico">Básico</option>
                      <option value="Intermediário">Intermediário</option>
                      <option value="Avançado">Avançado</option>
                      <option value="Fluente">Fluente</option>
                    </select>
                    <button
                      type="button"
                      onClick={handleAddLanguage}
                      className="px-4 bg-slate-900 text-white font-bold rounded-lg text-xs"
                    >
                      + Adicionar
                    </button>
                  </div>
                </div>
              </div>
            )}

            {currentStep === 6 && (
              <div>
                <p className="text-sm text-slate-600 mb-4 bg-blue-50 p-3 rounded-lg border border-blue-100">
                  <span className="font-semibold text-blue-800 block mb-1">
                    Apenas um lembrete:
                  </span>
                  Se você está buscando sua primeira oportunidade (Jovem
                  Aprendiz), não se preocupe em ter experiência profissional
                  formal. Você pode pular esta etapa ou incluir experiências
                  informais e voluntariado.
                </p>

                {experiences.length > 0 && (
                  <div className="mb-6 space-y-3">
                    <h4 className="text-sm font-bold text-slate-800 uppercase tracking-wider">
                      Histórico Profissional
                    </h4>
                    {experiences.map((exp, index) => (
                      <div
                        key={index}
                        className="flex justify-between items-center bg-slate-50 border border-slate-200 p-3 rounded-lg text-sm"
                      >
                        <div>
                          <p className="font-bold text-slate-800">{exp.role}</p>
                          <p className="text-slate-600">
                            {exp.company} •{" "}
                            {exp.current ? "Trabalho Atual" : exp.duration}
                          </p>
                        </div>
                        <button
                          onClick={() => handleRemoveExperience(index)}
                          className="text-red-400 hover:text-red-600 p-1.5"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                <div className="border border-slate-200 rounded-lg p-5 bg-slate-50/50 mb-4">
                  <h4 className="font-bold text-slate-800 text-sm mb-3 uppercase tracking-wide">
                    Incluir Trabalho ou Projeto
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="md:col-span-2">
                      <label className="block text-xs font-semibold text-slate-600 mb-1">
                        Empresa / Organização / Projeto Voluntário
                      </label>
                      <input
                        type="text"
                        value={tempCompany}
                        onChange={(e) => setTempCompany(e.target.value)}
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white outline-none"
                        placeholder="Ex: Padaria Central de Osasco / Trabalho Voluntário Paróquia"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1">
                        Cargo / Atividade
                      </label>
                      <input
                        type="text"
                        value={tempRole}
                        onChange={(e) => setTempRole(e.target.value)}
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white outline-none"
                        placeholder="Ex: Auxiliar Administrativo / Atendente"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1">
                        Área de atuação
                      </label>
                      <input
                        type="text"
                        value={tempAreaExp}
                        onChange={(e) => setTempAreaExp(e.target.value)}
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white outline-none"
                        placeholder="Ex: Administrativa, Vendas, TI..."
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1">
                        Data de Início
                      </label>
                      <input
                        type="month"
                        value={tempStartDateExp}
                        onChange={(e) => setTempStartDateExp(e.target.value)}
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1">
                        Data de Término
                      </label>
                      <input
                        type="month"
                        value={tempEndDateExp}
                        onChange={(e) => setTempEndDateExp(e.target.value)}
                        disabled={tempCurrent}
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white outline-none disabled:bg-slate-100 disabled:opacity-50"
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-xs font-semibold text-slate-600 mb-1">
                        Descreva sua experiência
                      </label>
                      <textarea
                        rows={3}
                        value={tempDescExp}
                        onChange={(e) => setTempDescExp(e.target.value)}
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white outline-none resize-none"
                        placeholder="Descreva brevemente suas atividades e responsabilidades..."
                      ></textarea>
                    </div>
                    <div className="md:col-span-2">
                      <div className="flex items-center mt-2">
                        <input
                          type="checkbox"
                          id="tcurrent"
                          checked={tempCurrent}
                          onChange={(e) => setTempCurrent(e.target.checked)}
                          className="w-4 h-4 text-blue-600 border-slate-300 rounded focus:ring-blue-500"
                        />
                        <label
                          htmlFor="tcurrent"
                          className="ml-2 text-sm text-slate-700 font-medium"
                        >
                          Trabalho atualmente aqui
                        </label>
                      </div>
                    </div>
                  </div>
                  <div className="mt-4 flex justify-end">
                    <button
                      type="button"
                      onClick={handleAddExperience}
                      className="px-4 py-2 bg-slate-900 text-white rounded text-xs font-bold hover:bg-slate-800 transition-colors flex items-center gap-1"
                    >
                      <Plus size={14} /> Incluir Experiência
                    </button>
                  </div>
                </div>
              </div>
            )}

            {currentStep === 7 && (
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-6">
                <h3 className="text-lg font-bold text-slate-900 mb-2">
                  Quase lá, {name}!
                </h3>
                <p className="text-sm text-slate-600 mb-4 font-medium">
                  Revise atentamente suas informações. Lembre-se, este será seu
                  currículo único unificado no programa INOVA.
                </p>

                <div className="bg-white border rounded-lg p-4 mb-6 space-y-2 text-xs text-slate-600">
                  <p>
                    <strong>Nome Completo:</strong> {name}
                  </p>
                  <p>
                    <strong>E-mail:</strong> {email}
                  </p>
                  <p>
                    <strong>Telefone:</strong> {phone}
                  </p>
                  <p>
                    <strong>Cidade:</strong> {city} - {neighborhood} ({state})
                  </p>
                  <p>
                    <strong>Cadastro para:</strong>{" "}
                    {type === "aprendiz"
                      ? "Jovem Aprendiz"
                      : type === "estagio"
                        ? "Estágio"
                        : "Jovem Aprendiz / Estágio"}
                  </p>
                  <p>
                    <strong>Total Formações Acadêmicas:</strong>{" "}
                    {education.length}
                  </p>
                  <p>
                    <strong>Cursos complementares inseridos:</strong>{" "}
                    {courses.length}
                  </p>
                  <p>
                    <strong>Trabalhos inseridos:</strong> {experiences.length}
                  </p>
                </div>

                <div className="flex items-center gap-3 p-4 bg-amber-50 text-amber-800 rounded-lg border border-amber-200 mb-6 font-semibold text-sm">
                  <Check className="shrink-0 text-amber-600" size={18} />
                  Declaro que as informações preenchidas são verdadeiras e estou
                  ciente de que a comprovação escolar poderá ser auditada.
                </div>
                <div className="space-y-2">
                  <p className="text-sm text-slate-500">
                    Ao finalizar, seu currículo ficará disponível para as
                    equipes de triagem avançada do backoffice e para propostas
                    das empresas parceiras.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-4 md:px-8 border-t border-slate-200 bg-slate-50 flex items-center justify-between shrink-0">
          <button
            onClick={prevStep}
            disabled={currentStep === 1}
            className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-slate-600 hover:text-slate-900 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ChevronLeft size={16} /> Voltar
          </button>

          {currentStep < STEPS.length ? (
            <button
              onClick={nextStep}
              className="flex items-center gap-2 px-6 py-2.5 bg-blue-600 text-white text-sm font-semibold rounded-lg hover:bg-blue-700 transition-colors shadow-sm"
            >
              Próxima Etapa <ChevronRight size={16} />
            </button>
          ) : (
            <button
              onClick={submitForm}
              className="flex items-center gap-2 px-6 py-2.5 bg-emerald-600 text-white text-sm font-semibold rounded-lg hover:bg-emerald-700 transition-colors shadow-sm"
            >
              <Save size={16} /> Finalizar e Publicar
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
