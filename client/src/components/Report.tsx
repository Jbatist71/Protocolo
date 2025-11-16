import { useForm } from '@/contexts/FormContext';
import { useAgroecologyAnalysis } from '@/hooks/useAgroecologyAnalysis';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';
import { CheckCircle2, AlertCircle, TrendingUp } from 'lucide-react';

export default function Report() {
  const { formData } = useForm();
  const analysis = useAgroecologyAnalysis(formData.scores);

  const radarData = analysis.dimensions.map(dim => ({
    name: dim.key,
    value: Math.round(dim.percentage),
    fullMark: 100
  }));

  return (
    <div className="space-y-6 w-full">
      {/* Total Score Card */}
      <Card className="w-full border-2" style={{ borderColor: analysis.phase.color }}>
        <CardHeader>
          <CardTitle>4. Laudo Técnico Preliminar</CardTitle>
          <CardDescription>
            Diagnóstico automático baseado nas pontuações inseridas
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {/* Score Display */}
            <div 
              className="p-6 rounded-lg text-center text-white"
              style={{ backgroundColor: analysis.phase.color }}
            >
              <p className="text-sm font-semibold mb-2">PONTUAÇÃO TOTAL</p>
              <p className="text-4xl font-bold mb-2">{analysis.totalScore}/{analysis.maxScore}</p>
              <p className="text-lg font-semibold">{analysis.phase.name}</p>
            </div>

            {/* Progress Bar */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="font-semibold">Progresso na Transição</span>
                <span className="text-gray-600">{Math.round(analysis.percentage)}%</span>
              </div>
              <Progress value={analysis.percentage} className="h-3" />
            </div>

            {/* Phase Description */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-sm text-blue-800">
              <p className="font-semibold mb-2">Características da Fase Identificada:</p>
              <p>{analysis.phase.description}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Dimension Analysis */}
      <Card className="w-full">
        <CardHeader>
          <CardTitle className="text-lg">Análise por Dimensão</CardTitle>
          <CardDescription>
            Desempenho relativo em cada dimensão avaliada
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Radar Chart */}
          <div className="w-full h-80">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={radarData}>
                <PolarGrid stroke="#e5e7eb" />
                <PolarAngleAxis dataKey="name" />
                <PolarRadiusAxis angle={90} domain={[0, 100]} />
                <Radar 
                  name="Desempenho (%)" 
                  dataKey="value" 
                  stroke="#16a34a" 
                  fill="#16a34a" 
                  fillOpacity={0.6}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>

          {/* Dimension Scores */}
          <div className="space-y-4">
            {analysis.dimensions.map((dim) => (
              <div key={dim.key} className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="font-semibold text-sm">{dim.key}. {dim.name}</span>
                  <span className="text-sm font-bold text-green-700">
                    {dim.score}/{dim.maxScore} ({Math.round(dim.percentage)}%)
                  </span>
                </div>
                <Progress value={dim.percentage} className="h-2" />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Strengths */}
      {analysis.strengths.length > 0 && (
        <Card className="w-full border-l-4 border-l-green-500">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-green-600" />
              Pontos Fortes Identificados
            </CardTitle>
            <CardDescription>
              Práticas com nota 4 ou 5 que demonstram avanço significativo
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {analysis.strengths.map((strength) => (
                <li key={strength.key} className="flex items-start gap-3 p-3 bg-green-50 rounded-lg">
                  <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-sm">{strength.key}. {strength.name}</p>
                    <p className="text-xs text-gray-600">Nota: {strength.score}/5</p>
                  </div>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}

      {/* Weaknesses */}
      {analysis.weaknesses.length > 0 && (
        <Card className="w-full border-l-4 border-l-red-500">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-red-600" />
              Desafios e Pontos a Melhorar
            </CardTitle>
            <CardDescription>
              Principais gargalos para avanço (notas 0, 1 ou 2)
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {analysis.weaknesses.map((weakness) => (
                <li key={weakness.key} className="flex items-start gap-3 p-3 bg-red-50 rounded-lg">
                  <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-sm">{weakness.key}. {weakness.name}</p>
                    <p className="text-xs text-gray-600">Nota: {weakness.score}/5</p>
                  </div>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}

      {/* Challenges */}
      {analysis.challenges.length > 0 && (
        <Card className="w-full border-l-4 border-l-yellow-500">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-yellow-600" />
              Indicadores em Desenvolvimento
            </CardTitle>
            <CardDescription>
              Práticas com nota 3 que podem ser aprimoradas
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {analysis.challenges.map((challenge) => (
                <li key={challenge.key} className="flex items-start gap-3 p-3 bg-yellow-50 rounded-lg">
                  <TrendingUp className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-sm">{challenge.key}. {challenge.name}</p>
                    <p className="text-xs text-gray-600">Nota: {challenge.score}/5</p>
                  </div>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
