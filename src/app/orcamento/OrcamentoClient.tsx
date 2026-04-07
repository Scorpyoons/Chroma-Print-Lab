"use client";

import { useState } from "react";
import { Upload, CheckCircle, ArrowLeft, ArrowRight, Send } from "lucide-react";
import SectionTitle from "@/components/SectionTitle";

const stepLabels = [
  "Tipo de Projeto",
  "Especificacoes",
  "Upload de Arquivo",
  "Dados de Contato",
];

const projectTypes = [
  { value: "prototipo", label: "Prototipo" },
  { value: "peca_final", label: "Peca Final" },
  { value: "producao_serie", label: "Producao em Serie" },
  { value: "outro", label: "Outro" },
];

const materialOptions = ["PLA", "ABS", "PETG", "TPU", "Nylon", "Resina"];

const howFoundOptions = [
  "Google",
  "Redes Sociais",
  "Indicacao",
  "Evento",
  "Outro",
];

export default function OrcamentoClient() {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [dragActive, setDragActive] = useState(false);

  const [form, setForm] = useState({
    projectType: "",
    material: "",
    color: "",
    width: "",
    height: "",
    depth: "",
    quantity: "1",
    file: null as File | null,
    observations: "",
    name: "",
    email: "",
    phone: "",
    company: "",
    howFound: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setErrors((prev) => {
      const copy = { ...prev };
      delete copy[e.target.name];
      return copy;
    });
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      setForm((prev) => ({ ...prev, file: e.dataTransfer.files[0] }));
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setForm((prev) => ({ ...prev, file: e.target.files![0] }));
    }
  };

  const validateStep = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (step === 1) {
      if (!form.projectType) newErrors.projectType = "Selecione o tipo de projeto.";
    }
    if (step === 2) {
      if (!form.material) newErrors.material = "Selecione o material.";
      if (!form.quantity || parseInt(form.quantity) < 1)
        newErrors.quantity = "Informe a quantidade.";
    }
    if (step === 4) {
      if (!form.name.trim()) newErrors.name = "Informe seu nome.";
      if (!form.email.trim()) newErrors.email = "Informe seu e-mail.";
      if (!form.phone.trim()) newErrors.phone = "Informe seu telefone.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const nextStep = () => {
    if (validateStep()) {
      setStep((s) => Math.min(s + 1, 4));
    }
  };

  const prevStep = () => {
    setStep((s) => Math.max(s - 1, 1));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateStep()) {
      setSubmitted(true);
    }
  };

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center max-w-md">
          <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            Obrigado!
          </h1>
          <p className="text-gray-600">
            Retornaremos em ate 2 horas.
          </p>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Hero Banner */}
      <section className="bg-primary-700 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Solicite um Orcamento
          </h1>
          <p className="text-lg text-white/80 max-w-2xl mx-auto">
            Preencha o formulario e receba seu orcamento em ate 2 horas.
          </p>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 max-w-2xl">
          {/* Progress Indicator */}
          <div className="flex items-center justify-between mb-10">
            {stepLabels.map((label, idx) => {
              const stepNum = idx + 1;
              const isActive = step === stepNum;
              const isCompleted = step > stepNum;
              return (
                <div key={label} className="flex-1 flex flex-col items-center">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold mb-2 ${
                      isCompleted
                        ? "bg-green-500 text-white"
                        : isActive
                        ? "bg-primary-600 text-white"
                        : "bg-gray-200 text-gray-500"
                    }`}
                  >
                    {isCompleted ? (
                      <CheckCircle className="w-5 h-5" />
                    ) : (
                      stepNum
                    )}
                  </div>
                  <span
                    className={`text-xs text-center hidden sm:block ${
                      isActive ? "text-primary-600 font-semibold" : "text-gray-400"
                    }`}
                  >
                    {label}
                  </span>
                </div>
              );
            })}
          </div>

          <form onSubmit={handleSubmit}>
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-200">
              {/* Step 1: Tipo de Projeto */}
              {step === 1 && (
                <div>
                  <h2 className="text-xl font-bold text-gray-900 mb-6">
                    Tipo de Projeto
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {projectTypes.map((pt) => (
                      <label
                        key={pt.value}
                        className={`flex items-center gap-3 border-2 rounded-xl p-4 cursor-pointer transition-colors ${
                          form.projectType === pt.value
                            ? "border-primary-500 bg-primary-50"
                            : "border-gray-200 hover:border-gray-300"
                        }`}
                      >
                        <input
                          type="radio"
                          name="projectType"
                          value={pt.value}
                          checked={form.projectType === pt.value}
                          onChange={handleChange}
                          className="accent-primary-600"
                        />
                        <span className="font-medium text-gray-900">
                          {pt.label}
                        </span>
                      </label>
                    ))}
                  </div>
                  {errors.projectType && (
                    <p className="text-red-500 text-sm mt-2">
                      {errors.projectType}
                    </p>
                  )}
                </div>
              )}

              {/* Step 2: Especificacoes */}
              {step === 2 && (
                <div>
                  <h2 className="text-xl font-bold text-gray-900 mb-6">
                    Especificacoes
                  </h2>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Material *
                      </label>
                      <select
                        name="material"
                        value={form.material}
                        onChange={handleChange}
                        className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                      >
                        <option value="">Selecione...</option>
                        {materialOptions.map((m) => (
                          <option key={m} value={m}>
                            {m}
                          </option>
                        ))}
                      </select>
                      {errors.material && (
                        <p className="text-red-500 text-sm mt-1">
                          {errors.material}
                        </p>
                      )}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Cor
                      </label>
                      <input
                        type="text"
                        name="color"
                        value={form.color}
                        onChange={handleChange}
                        placeholder="Ex: Preto, Branco, Vermelho..."
                        className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Dimensoes (mm)
                      </label>
                      <div className="grid grid-cols-3 gap-3">
                        <input
                          type="number"
                          name="width"
                          value={form.width}
                          onChange={handleChange}
                          placeholder="Largura"
                          className="border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                        />
                        <input
                          type="number"
                          name="height"
                          value={form.height}
                          onChange={handleChange}
                          placeholder="Altura"
                          className="border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                        />
                        <input
                          type="number"
                          name="depth"
                          value={form.depth}
                          onChange={handleChange}
                          placeholder="Profundidade"
                          className="border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Quantidade *
                      </label>
                      <input
                        type="number"
                        name="quantity"
                        min={1}
                        value={form.quantity}
                        onChange={handleChange}
                        className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                      />
                      {errors.quantity && (
                        <p className="text-red-500 text-sm mt-1">
                          {errors.quantity}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* Step 3: Upload de Arquivo */}
              {step === 3 && (
                <div>
                  <h2 className="text-xl font-bold text-gray-900 mb-6">
                    Upload de Arquivo
                  </h2>
                  <div
                    onDragEnter={handleDrag}
                    onDragLeave={handleDrag}
                    onDragOver={handleDrag}
                    onDrop={handleDrop}
                    className={`border-2 border-dashed rounded-xl p-10 text-center transition-colors ${
                      dragActive
                        ? "border-primary-500 bg-primary-50"
                        : "border-gray-300 bg-gray-50"
                    }`}
                  >
                    <Upload className="w-10 h-10 text-gray-400 mx-auto mb-3" />
                    <p className="text-gray-600 mb-1">
                      Arraste e solte seu arquivo aqui
                    </p>
                    <p className="text-xs text-gray-400 mb-4">
                      Formatos aceitos: .stl, .obj, .3mf, .step
                    </p>
                    <label className="inline-block bg-primary-600 hover:bg-primary-700 text-white text-sm font-medium px-5 py-2 rounded-lg cursor-pointer transition-colors">
                      Escolher Arquivo
                      <input
                        type="file"
                        accept=".stl,.obj,.3mf,.step"
                        onChange={handleFileChange}
                        className="hidden"
                      />
                    </label>
                    {form.file && (
                      <p className="mt-4 text-sm text-green-600 font-medium">
                        Arquivo selecionado: {form.file.name}
                      </p>
                    )}
                  </div>
                  <div className="mt-6">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Observacoes
                    </label>
                    <textarea
                      name="observations"
                      value={form.observations}
                      onChange={handleChange}
                      rows={4}
                      placeholder="Detalhes adicionais sobre o projeto..."
                      className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none"
                    />
                  </div>
                </div>
              )}

              {/* Step 4: Dados de Contato */}
              {step === 4 && (
                <div>
                  <h2 className="text-xl font-bold text-gray-900 mb-6">
                    Dados de Contato
                  </h2>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Nome *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                      />
                      {errors.name && (
                        <p className="text-red-500 text-sm mt-1">
                          {errors.name}
                        </p>
                      )}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        E-mail *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                      />
                      {errors.email && (
                        <p className="text-red-500 text-sm mt-1">
                          {errors.email}
                        </p>
                      )}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Telefone *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                      />
                      {errors.phone && (
                        <p className="text-red-500 text-sm mt-1">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Empresa
                      </label>
                      <input
                        type="text"
                        name="company"
                        value={form.company}
                        onChange={handleChange}
                        placeholder="Opcional"
                        className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Como nos encontrou?
                      </label>
                      <select
                        name="howFound"
                        value={form.howFound}
                        onChange={handleChange}
                        className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                      >
                        <option value="">Selecione...</option>
                        {howFoundOptions.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Navigation Buttons */}
            <div className="flex justify-between mt-6">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={prevStep}
                  className="flex items-center gap-2 bg-gray-200 hover:bg-gray-300 text-gray-700 font-medium px-6 py-3 rounded-lg transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Voltar
                </button>
              ) : (
                <div />
              )}

              {step < 4 ? (
                <button
                  type="button"
                  onClick={nextStep}
                  className="flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white font-medium px-6 py-3 rounded-lg transition-colors"
                >
                  Proximo
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="submit"
                  className="flex items-center gap-2 bg-accent-500 hover:bg-accent-600 text-white font-semibold px-6 py-3 rounded-lg transition-colors"
                >
                  <Send className="w-4 h-4" />
                  Enviar
                </button>
              )}
            </div>
          </form>
        </div>
      </section>
    </>
  );
}
