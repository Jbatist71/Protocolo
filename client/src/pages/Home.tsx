import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useForm } from '@/contexts/FormContext';
import GeneralInfo from '@/components/GeneralInfo';
import IndicatorTable from '@/components/IndicatorTable';
import Report from '@/components/Report';
import ActionPlan from '@/components/ActionPlan';
import PhotoGallery from '@/components/PhotoGallery';
import PDFExporter from '@/components/PDFExporter';
import { RotateCcw, Leaf } from 'lucide-react';

// Indicator data for each dimension
const INDICATORS_DATA = {
  A: {
    name: 'Manejo do Solo e da Fertilidade',
    indicators: [
      {
        key: 'A1',
        name: 'Cobertura do Solo',
        guide: [
          { score: 0, description: 'Solo permanentemente descoberto e exposto.' },
          { score: 1, description: 'Cobertura parcial com restos culturais, mas com longos períodos de exposição.' },
          { score: 2, description: 'Uso incipiente de plantas de cobertura ou adubação verde em pequenas áreas.' },
          { score: 3, description: 'Adoção de plantio direto ou cultivo mínimo na maior parte da área produtiva.' },
          { score: 4, description: 'Uso constante e diversificado de plantas de cobertura (coquetéis) e/ou adubação verde.' },
          { score: 5, description: 'Sistema com cobertura permanente e viva do solo (ex: consórcios densos, SAFs).' }
        ]
      },
      {
        key: 'A2',
        name: 'Uso de Adubos Químicos Sintéticos (NPK)',
        guide: [
          { score: 0, description: 'Uso intensivo e calendarizado de adubos sintéticos em todas as culturas.' },
          { score: 1, description: 'Redução da dose recomendada ou aplicação mais localizada.' },
          { score: 2, description: 'Uso apenas em culturas mais exigentes ou em momentos críticos, combinado com adubos orgânicos.' },
          { score: 3, description: 'Uso eventual, apenas para "socorrer" a lavoura. A base da adubação é orgânica.' },
          { score: 4, description: 'Não utiliza mais adubos sintéticos, mas ainda compra adubos orgânicos externos.' },
          { score: 5, description: 'Fertilidade totalmente mantida pelo sistema (ciclagem de nutrientes, adubação verde, etc.).' }
        ]
      },
      {
        key: 'A3',
        name: 'Produção e Uso de Compostos/Biofertilizantes',
        guide: [
          { score: 0, description: 'Não produz nem utiliza nenhum tipo de composto ou biofertilizante.' },
          { score: 1, description: 'Junta esterco ou restos de capina sem técnica de compostagem.' },
          { score: 2, description: 'Produz composto simples (leira estática) ou biofertilizante aeróbico.' },
          { score: 3, description: 'Produz composto de boa qualidade e/ou biofertilizantes (ex: Supermagro) que suprem parte significativa da demanda.' },
          { score: 4, description: 'Domina diferentes técnicas (compostagem, vermicompostagem, bokashi) e produz todo o necessário para a propriedade.' },
          { score: 5, description: 'A produção de fertilizantes orgânicos está totalmente integrada aos ciclos da propriedade, utilizando todos os resíduos disponíveis.' }
        ]
      },
      {
        key: 'A4',
        name: 'Manejo da Compactação e Erosão do Solo',
        guide: [
          { score: 0, description: 'Sinais severos de erosão (voçorocas, sulcos) e compactação. Nenhuma prática de conservação.' },
          { score: 1, description: 'Preocupação com o problema, mas poucas ações práticas.' },
          { score: 2, description: 'Adoção de práticas pontuais, como plantio em nível em algumas áreas.' },
          { score: 3, description: 'Implementação de curvas de nível, terraços ou barreiras de contenção na maior parte das áreas declivosas.' },
          { score: 4, description: 'Combinação de práticas mecânicas (curvas) e vegetativas (barreiras vivas, cordões) para controle total da erosão.' },
          { score: 5, description: 'O desenho do sistema (ex: SAFs em contorno) e a saúde do solo (estrutura) previnem naturalmente a erosão e a compactação.' }
        ]
      }
    ]
  },
  B: {
    name: 'Agrobiodiversidade',
    indicators: [
      {
        key: 'B1',
        name: 'Diversificação de Culturas (Policultivos)',
        guide: [
          { score: 0, description: 'Monocultura ou produção de apenas 2-3 espécies comerciais.' },
          { score: 1, description: 'Início de rotação de culturas.' },
          { score: 2, description: 'Rotação de culturas estabelecida e/ou consórcios simples (ex: milho com feijão).' },
          { score: 3, description: 'Presença de policultivos com 5 a 10 espécies diferentes na mesma área, com planejamento espacial e temporal.' },
          { score: 4, description: 'Sistemas produtivos altamente diversificados (hortas, pomares, lavouras) com mais de 15 espécies.' },
          { score: 5, description: 'A propriedade funciona como um agroecossistema complexo, com sinergia entre os componentes.' }
        ]
      },
      {
        key: 'B2',
        name: 'Integração Lavoura-Pecuária-Floresta (ILPF)',
        guide: [
          { score: 0, description: 'Componentes totalmente separados e sem sinergia.' },
          { score: 1, description: 'Uso do esterco animal na lavoura, mas sem manejo integrado.' },
          { score: 2, description: 'Pastoreio em área de pousio ou uso de restos culturais para alimentação animal.' },
          { score: 3, description: 'Sistema ILP ou IPF planejado, com sinergia entre os componentes (ex: pastagem consorciada).' },
          { score: 4, description: 'Sistema ILPF bem estabelecido, com benefícios claros para o solo, animais e culturas.' },
          { score: 5, description: 'Sistema agrossilvipastoril complexo, com alta ciclagem de nutrientes e bem-estar animal.' }
        ]
      },
      {
        key: 'B3',
        name: 'Preservação e Enriquecimento da Vegetação Nativa',
        guide: [
          { score: 0, description: 'Áreas de preservação degradadas, desmatadas ou inexistentes.' },
          { score: 1, description: 'Áreas delimitadas, mas sem manejo ativo para recuperação.' },
          { score: 2, description: 'Isolamento das áreas e início de controle de fatores de degradação (fogo, gado).' },
          { score: 3, description: 'Ações ativas de recuperação (plantio de mudas nativas, controle de exóticas).' },
          { score: 4, description: 'Áreas em bom estado de conservação, com corredores ecológicos conectando fragmentos.' },
          { score: 5, description: 'A vegetação nativa está totalmente integrada à paisagem produtiva, fornecendo serviços ecossistêmicos.' }
        ]
      }
    ]
  },
  C: {
    name: 'Manejo de Pragas e Doenças',
    indicators: [
      {
        key: 'C1',
        name: 'Uso de Agrotóxicos',
        guide: [
          { score: 0, description: 'Uso intensivo e preventivo (calendarizado) de agrotóxicos.' },
          { score: 1, description: 'Uso apenas quando a praga/doença atinge um nível de dano (MIP), mas ainda como principal ferramenta.' },
          { score: 2, description: 'Eliminação de uma classe de agrotóxico (ex: herbicidas) e redução das demais.' },
          { score: 3, description: 'Uso de agrotóxicos apenas em último caso, priorizando caldas e biopesticidas.' },
          { score: 4, description: 'Eliminação total do uso de agrotóxicos sintéticos.' },
          { score: 5, description: 'O equilíbrio do sistema (biodiversidade, solo saudável) previne o surgimento de surtos de pragas/doenças.' }
        ]
      },
      {
        key: 'C2',
        name: 'Uso de Práticas Alternativas',
        guide: [
          { score: 0, description: 'Desconhece ou não utiliza nenhuma prática alternativa.' },
          { score: 1, description: 'Uso experimental de uma ou duas receitas (ex: calda de fumo).' },
          { score: 2, description: 'Uso regular de caldas (bordalesa, sulfocálcica) e/ou extratos de plantas (nim).' },
          { score: 3, description: 'Produção e uso diversificado de caldas e biofertilizantes com ação defensiva.' },
          { score: 4, description: 'Manejo ativo do controle biológico (conservativo e/ou aumentativo), com áreas de refúgio para inimigos naturais.' },
          { score: 5, description: 'O manejo fitossanitário é baseado na promoção da saúde da planta e no equilíbrio ecológico.' }
        ]
      }
    ]
  },
  D: {
    name: 'Recursos Hídricos e Energia',
    indicators: [
      {
        key: 'D1',
        name: 'Uso Racional e Conservação da Água',
        guide: [
          { score: 0, description: 'Uso indiscriminado da água, irrigação por aspersão em horas quentes, sem medição.' },
          { score: 1, description: 'Preocupação com o desperdício, mas sem técnicas específicas.' },
          { score: 2, description: 'Adoção de irrigação mais eficiente (ex: gotejamento) em parte da área.' },
          { score: 3, description: 'Irrigação localizada e/ou baseada na necessidade da cultura em toda a área. Proteção de nascentes.' },
          { score: 4, description: 'Captação e armazenamento de água da chuva (cisternas, barragens) para uso produtivo.' },
          { score: 5, description: 'O sistema maximiza a infiltração de água no solo (solo esponjoso), reduzindo drasticamente a necessidade de irrigação.' }
        ]
      },
      {
        key: 'D2',
        name: 'Uso de Energia e Combustíveis Fósseis',
        guide: [
          { score: 0, description: 'Alta dependência de combustíveis fósseis (trator, motor) e energia da rede.' },
          { score: 1, description: 'Busca por otimizar o uso de máquinas para reduzir consumo.' },
          { score: 2, description: 'Uso de equipamentos de menor potência ou tração animal para algumas operações.' },
          { score: 3, description: 'Geração de parte da energia na propriedade (ex: painel solar para bomba d\'água, biodigestor simples).' },
          { score: 4, description: 'Geração de energia renovável que supre boa parte da demanda da propriedade.' },
          { score: 5, description: 'Propriedade autossuficiente em energia ou com balanço energético positivo.' }
        ]
      }
    ]
  },
  E: {
    name: 'Autonomia e Dependência Externa',
    indicators: [
      {
        key: 'E1',
        name: 'Autonomia de Sementes e Mudas',
        guide: [
          { score: 0, description: 'Compra 100% das sementes e mudas (híbridas/transgênicas).' },
          { score: 1, description: 'Guarda sementes de algumas variedades de polinização aberta (milho, feijão).' },
          { score: 2, description: 'Produz as próprias sementes para a maioria das culturas anuais e/ou produz as próprias mudas de hortaliças.' },
          { score: 3, description: 'Possui e maneja um banco de sementes crioulas, garantindo a reprodução para o ano seguinte.' },
          { score: 4, description: 'Além de produzir para si, troca sementes com outros agricultores em feiras e redes.' },
          { score: 5, description: 'É um guardião de sementes, multiplicando e disseminando ativamente a agrobiodiversidade local.' }
        ]
      },
      {
        key: 'E2',
        name: 'Dependência de Insumos Externos',
        guide: [
          { score: 0, description: 'Compra todos os insumos (fertilizantes, defensivos, ração, etc.).' },
          { score: 1, description: 'Produz um tipo de insumo na propriedade (ex: esterco).' },
          { score: 2, description: 'Produz parte significativa dos fertilizantes (composto) e/ou parte da alimentação animal.' },
          { score: 3, description: 'A maior parte da fertilidade e da alimentação animal é gerada internamente. Compras são pontuais.' },
          { score: 4, description: 'Praticamente autossuficiente em insumos, com alta ciclagem de nutrientes e matéria.' },
          { score: 5, description: 'O sistema é tão integrado que o conceito de "insumo" desaparece, sendo substituído por "processos e ciclos".' }
        ]
      }
    ]
  },
  F: {
    name: 'Social, Comercialização e Gestão',
    indicators: [
      {
        key: 'F1',
        name: 'Canais de Comercialização',
        guide: [
          { score: 0, description: 'Venda total para um único atravessador ou cooperativa convencional.' },
          { score: 1, description: 'Vende para mais de um atravessador ou busca mercados locais informais.' },
          { score: 2, description: 'Participa de feira livre municipal, vendendo diretamente ao consumidor.' },
          { score: 3, description: 'Vende em múltiplos canais curtos (feira, entrega de cestas, PNAA/PAA).' },
          { score: 4, description: 'Possui canais de comercialização consolidados e diversificados, com clientela fiel.' },
          { score: 5, description: 'Lidera ou participa ativamente de uma rede de consumo responsável (CSA) ou possui certificação participativa (OCS).' }
        ]
      },
      {
        key: 'F2',
        name: 'Agregação de Valor e Processamento',
        guide: [
          { score: 0, description: 'Vende 100% da produção in natura.' },
          { score: 1, description: 'Realiza beneficiamento mínimo (lavar, embalar).' },
          { score: 2, description: 'Processa parte da produção de forma artesanal para consumo próprio (polpa, compota).' },
          { score: 3, description: 'Processa e vende produtos beneficiados (geleias, pães, queijos) de forma regular.' },
          { score: 4, description: 'Possui uma pequena agroindústria familiar legalizada, com rótulo e marca própria.' },
          { score: 5, description: 'Produtos processados são reconhecidos no mercado pela sua qualidade e identidade territorial.' }
        ]
      },
      {
        key: 'F3',
        name: 'Organização Social e Troca de Conhecimentos',
        guide: [
          { score: 0, description: 'Família isolada, não participa de nenhuma organização.' },
          { score: 1, description: 'Participa de reuniões da comunidade, mas sem envolvimento com associações.' },
          { score: 2, description: 'É membro de uma associação de produtores, mas com participação passiva.' },
          { score: 3, description: 'Participa ativamente da associação, de mutirões e trocas de experiências.' },
          { score: 4, description: 'Ocupa cargos de liderança na associação ou organiza eventos (dias de campo, feiras de sementes).' },
          { score: 5, description: 'É referência na comunidade, disseminando ativamente conhecimentos e práticas agroecológicas.' }
        ]
      },
      {
        key: 'F4',
        name: 'Gestão da Propriedade e Planejamento',
        guide: [
          { score: 0, description: 'Nenhuma anotação de custos ou planejamento de safra.' },
          { score: 1, description: 'Anotações informais de gastos e vendas.' },
          { score: 2, description: 'Utiliza um caderno agrícola para registrar custos, produção e vendas de forma sistemática.' },
          { score: 3, description: 'Realiza planejamento anual da produção com base nos registros e na demanda do mercado.' },
          { score: 4, description: 'Utiliza alguma ferramenta de gestão (planilhas, caderneta agroecológica, aplicativos) para análise de custos, rentabilidade e tomada de decisão.' },
          { score: 5, description: 'A gestão é participativa (envolve a família), e o planejamento integra as dimensões econômica, ecológica e social.' }
        ]
      }
    ]
  }
};

export default function Home() {
  const { formData, resetForm } = useForm();
  const [activeTab, setActiveTab] = useState('general');

  const handleReset = () => {
    if (window.confirm('Tem certeza que deseja limpar o formulário? Esta ação não pode ser desfeita.')) {
      resetForm();
      setActiveTab('general');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
      {/* Header */}
      <header className="bg-white border-b-2 border-green-600 shadow-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Leaf className="w-8 h-8 text-green-600" />
              <div>
                <h1 className="text-2xl font-bold text-green-700">PMTA</h1>
                <p className="text-sm text-gray-600">Protocolo de Monitoramento da Transição Agroecológica</p>
              </div>
            </div>
            <div className="flex gap-2">
              <PDFExporter />
              <Button
                onClick={handleReset}
                variant="outline"
                className="gap-2"
              >
                <RotateCcw className="w-4 h-4" />
                Limpar
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-5 mb-8">
            <TabsTrigger value="general">Informações</TabsTrigger>
            <TabsTrigger value="evaluation">Avaliação</TabsTrigger>
            <TabsTrigger value="report">Laudo</TabsTrigger>
            <TabsTrigger value="action">Ações</TabsTrigger>
            <TabsTrigger value="photos">Fotos</TabsTrigger>
          </TabsList>

          {/* General Information Tab */}
          <TabsContent value="general" className="space-y-6">
            <GeneralInfo />
          </TabsContent>

          {/* Evaluation Tab */}
          <TabsContent value="evaluation" className="space-y-6">
            {Object.entries(INDICATORS_DATA).map(([key, data]) => (
              <IndicatorTable
                key={key}
                dimensionKey={key}
                dimensionName={data.name}
                indicators={data.indicators}
              />
            ))}
          </TabsContent>

          {/* Report Tab */}
          <TabsContent value="report" className="space-y-6">
            <Report />
          </TabsContent>

          {/* Action Plan Tab */}
          <TabsContent value="action" className="space-y-6">
            <ActionPlan />
          </TabsContent>

          {/* Photos Tab */}
          <TabsContent value="photos" className="space-y-6">
            <PhotoGallery />
          </TabsContent>
        </Tabs>
      </main>


    </div>
  );
}
