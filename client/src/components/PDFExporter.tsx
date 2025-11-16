import { useForm } from '@/contexts/FormContext';
import { useAgroecologyAnalysis } from '@/hooks/useAgroecologyAnalysis';
import { usePdfExport } from '@/hooks/usePdfExport';
import { Button } from '@/components/ui/button';
import { Download, Loader2 } from 'lucide-react';
import { useState } from 'react';

export default function PDFExporter() {
  const { formData } = useForm();
  const analysis = useAgroecologyAnalysis(formData.scores);
  const { exportToPdf } = usePdfExport();
  const [isExporting, setIsExporting] = useState(false);

  const handleExport = async () => {
    setIsExporting(true);
    try {
      const filename = `PMTA-${formData.agricultor || 'Laudo'}-${new Date().toISOString().split('T')[0]}.pdf`;
      await exportToPdf('pdf-export-content', filename);
    } catch (error) {
      console.error('Error exporting PDF:', error);
      alert('Erro ao gerar PDF. Verifique o console para mais detalhes.');
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <>
      <Button
        onClick={handleExport}
        disabled={isExporting}
        className="gap-2 bg-green-600 hover:bg-green-700"
      >
        {isExporting ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            Gerando...
          </>
        ) : (
          <>
            <Download className="w-4 h-4" />
            Exportar PDF
          </>
        )}
      </Button>

      {/* Hidden PDF Content */}
      <div id="pdf-export-content" className="hidden">
        <PDFContent formData={formData} analysis={analysis} />
      </div>
    </>
  );
}

interface PDFContentProps {
  formData: any;
  analysis: any;
}

function PDFContent({ formData, analysis }: PDFContentProps) {
  return (
    <div className="p-8 bg-white text-black" style={{ fontSize: '12px', lineHeight: '1.4' }}>
      {/* Header */}
      <div className="text-center mb-8 pb-6" style={{ borderBottom: '2px solid #16a34a' }}>
        <h1 style={{ fontSize: '28px', fontWeight: 'bold', color: '#16a34a', marginBottom: '8px' }}>
          PMTA
        </h1>
        <p style={{ fontSize: '16px', color: '#333', marginBottom: '4px' }}>
          Protocolo de Monitoramento da Transição Agroecológica
        </p>
        <p style={{ fontSize: '12px', color: '#666' }}>
          Laudo Técnico de Diagnóstico
        </p>
      </div>

      {/* General Information */}
      <div className="mb-8">
        <h2 style={{ fontSize: '16px', fontWeight: 'bold', color: '#16a34a', marginBottom: '12px' }}>
          1. Informações Gerais da Propriedade
        </h2>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <tbody>
            <tr>
              <td style={{ padding: '6px', borderBottom: '1px solid #ddd', fontWeight: 'bold', width: '50%' }}>
                Propriedade:
              </td>
              <td style={{ padding: '6px', borderBottom: '1px solid #ddd' }}>
                {formData.propriedade || '—'}
              </td>
              <td style={{ padding: '6px', borderBottom: '1px solid #ddd', fontWeight: 'bold', width: '50%' }}>
                Agricultor(a)/Família:
              </td>
              <td style={{ padding: '6px', borderBottom: '1px solid #ddd' }}>
                {formData.agricultor || '—'}
              </td>
            </tr>
            <tr>
              <td style={{ padding: '6px', borderBottom: '1px solid #ddd', fontWeight: 'bold' }}>
                Data da Vistoria:
              </td>
              <td style={{ padding: '6px', borderBottom: '1px solid #ddd' }}>
                {formData.data_vistoria || '—'}
              </td>
              <td style={{ padding: '6px', borderBottom: '1px solid #ddd', fontWeight: 'bold' }}>
                Técnico(a):
              </td>
              <td style={{ padding: '6px', borderBottom: '1px solid #ddd' }}>
                {formData.tecnico || '—'}
              </td>
            </tr>
            <tr>
              <td colSpan={4} style={{ padding: '6px', borderBottom: '1px solid #ddd', fontWeight: 'bold' }}>
                Município/UF: {formData.municipio || '—'}
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Score Summary */}
      <div className="mb-8">
        <h2 style={{ fontSize: '16px', fontWeight: 'bold', color: '#16a34a', marginBottom: '12px' }}>
          2. Diagnóstico da Fase de Transição
        </h2>
        <div
          style={{
            padding: '12px',
            backgroundColor: analysis.phase.bgColor,
            border: `2px solid ${analysis.phase.color}`,
            borderRadius: '6px',
            textAlign: 'center',
            marginBottom: '12px'
          }}
        >
          <p style={{ fontSize: '14px', fontWeight: 'bold', color: analysis.phase.color, margin: '0' }}>
            {analysis.phase.name}
          </p>
          <p style={{ fontSize: '18px', fontWeight: 'bold', color: analysis.phase.color, margin: '6px 0 0 0' }}>
            {analysis.totalScore}/{analysis.maxScore} pontos ({Math.round(analysis.percentage)}%)
          </p>
        </div>
        <p style={{ fontSize: '11px', color: '#333', marginTop: '8px' }}>
          {analysis.phase.description}
        </p>
      </div>

      {/* Dimension Scores */}
      <div className="mb-8">
        <h2 style={{ fontSize: '16px', fontWeight: 'bold', color: '#16a34a', marginBottom: '12px' }}>
          3. Análise por Dimensão
        </h2>
        <table style={{ width: '100%', borderCollapse: 'collapse', border: '1px solid #ddd' }}>
          <thead>
            <tr style={{ backgroundColor: '#e0f2e0' }}>
              <th style={{ padding: '8px', textAlign: 'left', fontWeight: 'bold', borderRight: '1px solid #ddd' }}>
                Dimensão
              </th>
              <th style={{ padding: '8px', textAlign: 'center', fontWeight: 'bold', borderRight: '1px solid #ddd' }}>
                Pontuação
              </th>
              <th style={{ padding: '8px', textAlign: 'center', fontWeight: 'bold' }}>
                Percentual
              </th>
            </tr>
          </thead>
          <tbody>
            {analysis.dimensions.map((dim: any, idx: number) => (
              <tr key={idx} style={{ borderBottom: '1px solid #ddd' }}>
                <td style={{ padding: '8px', borderRight: '1px solid #ddd' }}>
                  <strong>{dim.key}.</strong> {dim.name}
                </td>
                <td style={{ padding: '8px', textAlign: 'center', borderRight: '1px solid #ddd', fontWeight: 'bold' }}>
                  {dim.score}/{dim.maxScore}
                </td>
                <td style={{ padding: '8px', textAlign: 'center' }}>
                  {Math.round(dim.percentage)}%
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Scores by Indicator */}
      <div className="mb-8">
        <h2 style={{ fontSize: '16px', fontWeight: 'bold', color: '#16a34a', marginBottom: '12px' }}>
          4. Pontuações por Indicador
        </h2>
        <table style={{ width: '100%', borderCollapse: 'collapse', border: '1px solid #ddd' }}>
          <thead>
            <tr style={{ backgroundColor: '#e0f2e0' }}>
              <th style={{ padding: '8px', textAlign: 'left', fontWeight: 'bold', borderRight: '1px solid #ddd', width: '70%' }}>
                Indicador
              </th>
              <th style={{ padding: '8px', textAlign: 'center', fontWeight: 'bold' }}>
                Nota
              </th>
            </tr>
          </thead>
          <tbody>
            {Object.entries(formData.scores).map(([key, score]: [string, any], idx: number) => (
              <tr key={idx} style={{ borderBottom: '1px solid #ddd' }}>
                <td style={{ padding: '8px', borderRight: '1px solid #ddd' }}>
                  <strong>{key}</strong>
                </td>
                <td style={{ padding: '8px', textAlign: 'center', fontWeight: 'bold' }}>
                  {score}/5
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Strengths */}
      {analysis.strengths.length > 0 && (
        <div className="mb-8">
          <h2 style={{ fontSize: '16px', fontWeight: 'bold', color: '#16a34a', marginBottom: '12px' }}>
            5. Pontos Fortes Identificados
          </h2>
          <p style={{ fontSize: '11px', color: '#666', marginBottom: '8px' }}>
            Práticas com nota 4 ou 5 que demonstram avanço significativo na transição agroecológica:
          </p>
          <ul style={{ margin: '0', paddingLeft: '20px' }}>
            {analysis.strengths.map((strength: any, idx: number) => (
              <li key={idx} style={{ marginBottom: '4px', fontSize: '11px' }}>
                <strong>{strength.key}. {strength.name}</strong> (Nota: {strength.score}/5)
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Weaknesses */}
      {analysis.weaknesses.length > 0 && (
        <div className="mb-8">
          <h2 style={{ fontSize: '16px', fontWeight: 'bold', color: '#16a34a', marginBottom: '12px' }}>
            6. Desafios e Pontos a Melhorar
          </h2>
          <p style={{ fontSize: '11px', color: '#666', marginBottom: '8px' }}>
            Principais gargalos para avanço na transição (notas 0, 1 ou 2):
          </p>
          <ul style={{ margin: '0', paddingLeft: '20px' }}>
            {analysis.weaknesses.map((weakness: any, idx: number) => (
              <li key={idx} style={{ marginBottom: '4px', fontSize: '11px' }}>
                <strong>{weakness.key}. {weakness.name}</strong> (Nota: {weakness.score}/5)
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Recommendations */}
      {formData.recommendations && (
        <div className="mb-8">
          <h2 style={{ fontSize: '16px', fontWeight: 'bold', color: '#16a34a', marginBottom: '12px' }}>
            7. Recomendações Técnicas
          </h2>
          <p style={{ fontSize: '11px', color: '#333', whiteSpace: 'pre-wrap', lineHeight: '1.6' }}>
            {formData.recommendations}
          </p>
        </div>
      )}

      {/* Action Plan */}
      {formData.actionPlan.some((ap: any) => ap.acao) && (
        <div className="mb-8">
          <h2 style={{ fontSize: '16px', fontWeight: 'bold', color: '#16a34a', marginBottom: '12px' }}>
            8. Plano de Ação Conjunto
          </h2>
          <table style={{ width: '100%', borderCollapse: 'collapse', border: '1px solid #ddd' }}>
            <thead>
              <tr style={{ backgroundColor: '#e0f2e0' }}>
                <th style={{ padding: '8px', textAlign: 'left', fontWeight: 'bold', borderRight: '1px solid #ddd', fontSize: '10px' }}>
                  Ação
                </th>
                <th style={{ padding: '8px', textAlign: 'left', fontWeight: 'bold', borderRight: '1px solid #ddd', fontSize: '10px' }}>
                  Responsável
                </th>
                <th style={{ padding: '8px', textAlign: 'left', fontWeight: 'bold', borderRight: '1px solid #ddd', fontSize: '10px' }}>
                  Prazo
                </th>
                <th style={{ padding: '8px', textAlign: 'left', fontWeight: 'bold', fontSize: '10px' }}>
                  Recursos
                </th>
              </tr>
            </thead>
            <tbody>
              {formData.actionPlan.filter((ap: any) => ap.acao).map((ap: any, idx: number) => (
                <tr key={idx} style={{ borderBottom: '1px solid #ddd' }}>
                  <td style={{ padding: '8px', borderRight: '1px solid #ddd', fontSize: '10px' }}>
                    {ap.acao}
                  </td>
                  <td style={{ padding: '8px', borderRight: '1px solid #ddd', fontSize: '10px' }}>
                    {ap.responsavel}
                  </td>
                  <td style={{ padding: '8px', borderRight: '1px solid #ddd', fontSize: '10px' }}>
                    {ap.prazo}
                  </td>
                  <td style={{ padding: '8px', fontSize: '10px' }}>
                    {ap.recursos}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Footer */}
      <div style={{ textAlign: 'center', fontSize: '10px', color: '#666', marginTop: '24px', paddingTop: '12px', borderTop: '1px solid #ddd' }}>
        <p style={{ margin: '0' }}>
          Gerado em {new Date().toLocaleDateString('pt-BR')} às {new Date().toLocaleTimeString('pt-BR')}
        </p>
        <p style={{ margin: '4px 0 0 0' }}>
          Protocolo de Monitoramento da Transição Agroecológica (PMTA)
        </p>
      </div>
    </div>
  );
}
