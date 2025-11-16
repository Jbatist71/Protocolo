import { useForm } from '@/contexts/FormContext';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Trash2, Plus } from 'lucide-react';

export default function ActionPlan() {
  const { formData, updateFormData, updateActionPlanItem, addActionPlanItem, removeActionPlanItem } = useForm();

  const handleRecommendationsChange = (value: string) => {
    updateFormData({ ...formData, recommendations: value });
  };

  return (
    <div className="space-y-6 w-full">
      {/* Recommendations */}
      <Card className="w-full">
        <CardHeader>
          <CardTitle>Recomendações Técnicas</CardTitle>
          <CardDescription>
            Com base no diagnóstico, descreva as recomendações prioritárias para a família
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Textarea
            placeholder="Ex: Para o desafio 'Baixa diversidade de culturas', recomenda-se iniciar um consórcio de milho com feijão-de-porco na próxima safra para adubação verde. Para o 'Solo compactado', sugere-se o uso de um subsolador ou a introdução de plantas com sistema radicular agressivo..."
            value={formData.recommendations}
            onChange={(e) => handleRecommendationsChange(e.target.value)}
            className="min-h-[150px] resize-none"
          />
        </CardContent>
      </Card>

      {/* Action Plan Table */}
      <Card className="w-full">
        <CardHeader>
          <CardTitle>5. Plano de Ação Conjunto</CardTitle>
          <CardDescription>
            Defina junto com a família as próximas ações, responsáveis e prazos para dar continuidade ao processo de transição
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {formData.actionPlan.map((item, index) => (
              <div key={index} className="border rounded-lg p-4 space-y-4 bg-gray-50">
                <div className="flex justify-between items-center mb-4">
                  <h4 className="font-semibold text-sm">Ação {index + 1}</h4>
                  {formData.actionPlan.length > 1 && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removeActionPlanItem(index)}
                      className="text-red-600 hover:text-red-700 hover:bg-red-50"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor={`acao-${index}`} className="text-sm">
                      Ação Proposta
                    </Label>
                    <Input
                      id={`acao-${index}`}
                      placeholder="Ex: Construir uma nova leira de compostagem"
                      value={item.acao}
                      onChange={(e) => updateActionPlanItem(index, { ...item, acao: e.target.value })}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor={`responsavel-${index}`} className="text-sm">
                      Responsável
                    </Label>
                    <Input
                      id={`responsavel-${index}`}
                      placeholder="João Pereira"
                      value={item.responsavel}
                      onChange={(e) => updateActionPlanItem(index, { ...item, responsavel: e.target.value })}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor={`prazo-${index}`} className="text-sm">
                      Prazo
                    </Label>
                    <Input
                      id={`prazo-${index}`}
                      placeholder="30 dias"
                      value={item.prazo}
                      onChange={(e) => updateActionPlanItem(index, { ...item, prazo: e.target.value })}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor={`recursos-${index}`} className="text-sm">
                      Recursos Necessários
                    </Label>
                    <Input
                      id={`recursos-${index}`}
                      placeholder="Esterco, palhada, mão de obra"
                      value={item.recursos}
                      onChange={(e) => updateActionPlanItem(index, { ...item, recursos: e.target.value })}
                    />
                  </div>
                </div>
              </div>
            ))}

            <Button
              onClick={addActionPlanItem}
              variant="outline"
              className="w-full gap-2"
            >
              <Plus className="w-4 h-4" />
              Adicionar Ação
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
