import { useForm } from '@/contexts/FormContext';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

interface IndicatorTableProps {
  dimensionKey: string;
  dimensionName: string;
  indicators: Array<{
    key: string;
    name: string;
    guide: Array<{ score: number; description: string }>;
  }>;
}

export default function IndicatorTable({ dimensionKey, dimensionName, indicators }: IndicatorTableProps) {
  const { formData, updateScore, updateObservation } = useForm();

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="text-lg">{dimensionKey}. {dimensionName}</CardTitle>
        <CardDescription>
          Avalie cada indicador de 0 a 5 com base na sua percepção técnica durante a visita
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-8">
          {indicators.map((indicator) => (
            <div key={indicator.key} className="border-b pb-6 last:border-b-0">
              <div className="mb-4">
                <h4 className="font-semibold text-base mb-2">{indicator.key}. {indicator.name}</h4>
                
                {/* Scoring Guide */}
                <div className="bg-gray-50 rounded-lg p-4 mb-4 text-sm">
                  <p className="font-semibold text-gray-700 mb-2">Guia de Pontuação:</p>
                  <ul className="space-y-1 text-gray-600">
                    {indicator.guide.map((guide) => (
                      <li key={guide.score} className="flex gap-2">
                        <span className="font-semibold text-gray-700 min-w-fit">{guide.score}:</span>
                        <span>{guide.description}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Score Select */}
                <div className="space-y-2">
                  <Label htmlFor={`score-${indicator.key}`} className="text-sm font-semibold">
                    Pontuação (0-5)
                  </Label>
                  <Select
                    value={String(formData.scores[indicator.key] || 0)}
                    onValueChange={(value) => updateScore(indicator.key, parseInt(value))}
                  >
                    <SelectTrigger id={`score-${indicator.key}`} className="font-semibold">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {[0, 1, 2, 3, 4, 5].map((score) => (
                        <SelectItem key={score} value={String(score)}>
                          {score}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Observations */}
                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor={`obs-${indicator.key}`} className="text-sm font-semibold">
                    Observações do Técnico
                  </Label>
                  <Textarea
                    id={`obs-${indicator.key}`}
                    placeholder="Descreva as práticas observadas, áreas, espécies utilizadas..."
                    value={formData.observations[indicator.key] || ''}
                    onChange={(e) => updateObservation(indicator.key, e.target.value)}
                    className="min-h-[80px] resize-none"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
