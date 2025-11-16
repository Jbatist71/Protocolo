import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface FormData {
  // General Information
  propriedade: string;
  agricultor: string;
  data_vistoria: string;
  tecnico: string;
  municipio: string;

  // Scores for all 17 indicators
  scores: {
    [key: string]: number;
  };

  // Observations
  observations: {
    [key: string]: string;
  };

  // Recommendations and action plan
  recommendations: string;
  actionPlan: Array<{
    acao: string;
    responsavel: string;
    prazo: string;
    recursos: string;
  }>;

  // Photos
  photos: string[];
}

interface FormContextType {
  formData: FormData;
  updateFormData: (data: Partial<FormData>) => void;
  updateScore: (indicator: string, score: number) => void;
  updateObservation: (indicator: string, observation: string) => void;
  updateActionPlanItem: (index: number, item: FormData['actionPlan'][0]) => void;
  addActionPlanItem: () => void;
  removeActionPlanItem: (index: number) => void;
  addPhoto: (photoData: string) => void;
  removePhoto: (index: number) => void;
  resetForm: () => void;
}

const FormContext = createContext<FormContextType | undefined>(undefined);

const initialFormData: FormData = {
  propriedade: '',
  agricultor: '',
  data_vistoria: new Date().toISOString().split('T')[0],
  tecnico: '',
  municipio: '',
  scores: {
    'A1': 0, 'A2': 0, 'A3': 0, 'A4': 0,
    'B1': 0, 'B2': 0, 'B3': 0,
    'C1': 0, 'C2': 0,
    'D1': 0, 'D2': 0,
    'E1': 0, 'E2': 0,
    'F1': 0, 'F2': 0, 'F3': 0, 'F4': 0,
  },
  observations: {
    'A1': '', 'A2': '', 'A3': '', 'A4': '',
    'B1': '', 'B2': '', 'B3': '',
    'C1': '', 'C2': '',
    'D1': '', 'D2': '',
    'E1': '', 'E2': '',
    'F1': '', 'F2': '', 'F3': '', 'F4': '',
  },
  recommendations: '',
  actionPlan: [
    { acao: '', responsavel: '', prazo: '', recursos: '' },
    { acao: '', responsavel: '', prazo: '', recursos: '' },
  ],
  photos: [],
};

export function FormProvider({ children }: { children: ReactNode }) {
  const [formData, setFormData] = useState<FormData>(initialFormData);

  const updateFormData = (data: Partial<FormData>) => {
    setFormData(prev => ({ ...prev, ...data }));
  };

  const updateScore = (indicator: string, score: number) => {
    setFormData(prev => ({
      ...prev,
      scores: { ...prev.scores, [indicator]: score }
    }));
  };

  const updateObservation = (indicator: string, observation: string) => {
    setFormData(prev => ({
      ...prev,
      observations: { ...prev.observations, [indicator]: observation }
    }));
  };

  const updateActionPlanItem = (index: number, item: FormData['actionPlan'][0]) => {
    setFormData(prev => ({
      ...prev,
      actionPlan: prev.actionPlan.map((ap, i) => i === index ? item : ap)
    }));
  };

  const addActionPlanItem = () => {
    setFormData(prev => ({
      ...prev,
      actionPlan: [...prev.actionPlan, { acao: '', responsavel: '', prazo: '', recursos: '' }]
    }));
  };

  const removeActionPlanItem = (index: number) => {
    setFormData(prev => ({
      ...prev,
      actionPlan: prev.actionPlan.filter((_, i) => i !== index)
    }));
  };

  const addPhoto = (photoData: string) => {
    setFormData(prev => ({
      ...prev,
      photos: [...prev.photos, photoData]
    }));
  };

  const removePhoto = (index: number) => {
    setFormData(prev => ({
      ...prev,
      photos: prev.photos.filter((_, i) => i !== index)
    }));
  };

  const resetForm = () => {
    setFormData(initialFormData);
  };

  return (
    <FormContext.Provider value={{
      formData,
      updateFormData,
      updateScore,
      updateObservation,
      updateActionPlanItem,
      addActionPlanItem,
      removeActionPlanItem,
      addPhoto,
      removePhoto,
      resetForm
    }}>
      {children}
    </FormContext.Provider>
  );
}

export function useForm() {
  const context = useContext(FormContext);
  if (!context) {
    throw new Error('useForm must be used within FormProvider');
  }
  return context;
}
