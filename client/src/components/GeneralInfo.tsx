import { useForm } from '@/contexts/FormContext';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function GeneralInfo() {
  const { formData, updateFormData } = useForm();

  const handleChange = (field: string, value: string) => {
    updateFormData({
      ...formData,
      [field]: value
    });
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>1. Informações Gerais da Propriedade</CardTitle>
        <CardDescription>
          Preencha os dados básicos da propriedade e da vistoria
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="propriedade">Local da Propriedade *</Label>
            <Input
              id="propriedade"
              placeholder="Ex: Sítio Esperança"
              value={formData.propriedade}
              onChange={(e) => handleChange('propriedade', e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="agricultor">Agricultor(a)/Família *</Label>
            <Input
              id="agricultor"
              placeholder="Ex: Maria da Silva e João Pereira"
              value={formData.agricultor}
              onChange={(e) => handleChange('agricultor', e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="data_vistoria">Data da Vistoria *</Label>
            <Input
              id="data_vistoria"
              type="date"
              value={formData.data_vistoria}
              onChange={(e) => handleChange('data_vistoria', e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="tecnico">Técnico(a) Responsável *</Label>
            <Input
              id="tecnico"
              placeholder="Insira seu nome"
              value={formData.tecnico}
              onChange={(e) => handleChange('tecnico', e.target.value)}
            />
          </div>

          <div className="space-y-2 md:col-span-2">
            <Label htmlFor="municipio">Município/UF *</Label>
            <Input
              id="municipio"
              placeholder="Ex: Garanhuns/PE"
              value={formData.municipio}
              onChange={(e) => handleChange('municipio', e.target.value)}
            />
          </div>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-sm text-blue-800">
          <p className="font-semibold mb-2">ℹ️ Informações Importantes</p>
          <p>
            Este protocolo foi desenvolvido para auxiliar técnicos de extensão rural e agricultores familiares a diagnosticar, planejar e monitorar o processo de transição de um modelo de produção convencional para a Agroecologia.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
