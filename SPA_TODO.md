# SPA - Sistema de Produção Agroecológica - TODO List

## Fase 1: Autenticação Google OAuth

### Autenticação
- [ ] Implementar Google Identity Services (gapi)
- [ ] Tela de login com opções (Pessoal / Link Admin)
- [ ] Fluxo OAuth para conta pessoal
- [ ] Validação de link admin (hash único)
- [ ] Tela de login CPF/Senha para técnicos
- [ ] Armazenar token no LocalStorage
- [ ] Logout e limpeza de sessão
- [ ] Recuperação de sessão ao recarregar página

### Gerenciamento de Sessão
- [ ] Detectar expiração de token
- [ ] Refresh automático de token
- [ ] Redirecionamento para login se expirado

## Fase 2: Cadastro de Propriedades

### Módulo SPA (Sistema de Produção Agroecológica)
- [ ] Tela de cadastro de propriedade
- [ ] Geração automática de ID único (UUID v4)
- [ ] Validação de CPF (algoritmo mod 11)
- [ ] Campo de telefone (máscara)
- [ ] Campo de email (validação)
- [ ] Seleção de município (lista ou autocomplete)
- [ ] Georeferenciamento automático (Geolocation API)
- [ ] Entrada manual de coordenadas (lat/long)
- [ ] Armazenamento em IndexedDB
- [ ] Sincronização com Google Sheets

### Busca de Propriedades
- [ ] Buscar por CPF
- [ ] Buscar por Nome da Pessoa de Referência
- [ ] Filtrar por Município
- [ ] Dropdown com propriedades encontradas
- [ ] Seleção de propriedade para preenchimento

## Fase 3: Google Sheets Integration

### Criação Automática de Planilha
- [ ] Autenticação com Google Sheets API
- [ ] Criar planilha automaticamente
- [ ] Criar abas (Propriedades, Formulários, Técnicos, Links, Estatísticas)
- [ ] Adicionar headers nas abas
- [ ] Compartilhar planilha com usuário
- [ ] Armazenar ID da planilha no LocalStorage
- [ ] Gerar link de acesso à planilha

### Sincronização com Sheets
- [ ] Ler dados da planilha
- [ ] Escrever dados na planilha
- [ ] Atualizar dados existentes
- [ ] Detectar conflitos de edição
- [ ] Sincronização bidirecional

## Fase 4: Formulário PMTA Integrado

### Formulário
- [ ] Integrar formulário PMTA existente
- [ ] Vincular a propriedade selecionada
- [ ] Cálculo automático de pontuação
- [ ] Identificação de fase (0-5)
- [ ] Permitir múltiplos formulários por propriedade
- [ ] Armazenar data de preenchimento
- [ ] Armazenar data de última edição
- [ ] Permitir edição até 3 horas após criação
- [ ] Aviso ao usuário se tentar editar após 3h
- [ ] Permitir remoção (marca como "removida")
- [ ] Não contar formulários removidos em estatísticas

### Campos Específicos
- [ ] Permitir quebra de linha em "Ação Proposta"
- [ ] Validar campos obrigatórios
- [ ] Salvar rascunhos automaticamente
- [ ] Recuperar rascunhos ao recarregar

## Fase 5: Dashboard e Estatísticas

### Dashboard Principal
- [ ] Tela de dashboard
- [ ] Resumo de propriedades cadastradas
- [ ] Resumo de formulários preenchidos

### Filtros
- [ ] Filtro por Propriedade
- [ ] Filtro por Município
- [ ] Filtro por Período (data início/fim)
- [ ] Filtro por Fase (individual)
- [ ] Filtro por Fase (agrupada: 1-3, 4-5)
- [ ] Aplicar múltiplos filtros simultaneamente

### Gráficos e Visualizações
- [ ] Gráfico de distribuição por fase (pizza/barra)
- [ ] Gráfico de evolução temporal (linha)
- [ ] Gráfico de pontos fortes (top 5)
- [ ] Gráfico de desafios (top 5)
- [ ] Radar de desempenho por dimensão
- [ ] Tabela de propriedades com últimas avaliações

### Estatísticas Agregadas
- [ ] Quantidade de propriedades por fase
- [ ] Quantidade de propriedades por município
- [ ] Quantidade de formulários por período
- [ ] Média de pontuação por dimensão
- [ ] Evolução de fase ao longo do tempo

## Fase 6: Offline-First e Sincronização

### Service Worker
- [ ] Registrar Service Worker
- [ ] Cache de assets estáticos
- [ ] Detecção de conexão
- [ ] Fila de sincronização offline

### Sincronização Automática
- [ ] Detectar quando volta à internet
- [ ] Sincronizar fila de formulários pendentes
- [ ] Sincronizar fila de propriedades pendentes
- [ ] Sincronizar fila de remoções pendentes
- [ ] Resolver conflitos de edição
- [ ] Notificar usuário de sincronização

### IndexedDB
- [ ] Armazenar propriedades em cache
- [ ] Armazenar formulários em cache
- [ ] Armazenar fila de sincronização
- [ ] Armazenar timestamp de última sincronização
- [ ] Limpar cache antigo periodicamente

## Fase 7: Compartilhamento

### Email
- [ ] Integrar Gmail API
- [ ] Enviar PDF do relatório por email
- [ ] Usar email do Google autenticado
- [ ] Usar email cadastrado na propriedade
- [ ] Adicionar mensagem customizável
- [ ] Confirmar envio ao usuário

### WhatsApp
- [ ] Abrir WhatsApp Web com link
- [ ] Permitir seleção de contato
- [ ] Enviar mensagem com link do PDF
- [ ] Gerar link compartilhável do PDF (Google Drive)

### PDF Local
- [ ] Gerar PDF do relatório completo
- [ ] Incluir todas as informações do formulário
- [ ] Incluir gráficos e análises
- [ ] Download automático no dispositivo

## Fase 8: Painel de Configurações

### Configurações Gerais
- [ ] Tela de configurações
- [ ] Exibir link da planilha criada
- [ ] Botão para acessar planilha
- [ ] Opção de desconectar
- [ ] Opção de limpar dados locais

### Painel Admin
- [ ] Gerenciar técnicos (CRUD)
- [ ] Cadastrar novo técnico (CPF/Nome/Email/Senha)
- [ ] Listar técnicos
- [ ] Editar dados de técnico
- [ ] Desativar/Ativar técnico
- [ ] Deletar técnico
- [ ] Gerar link de acesso
- [ ] Revogar link de acesso
- [ ] Revogar acesso individual de técnico
- [ ] Visualizar histórico de acessos

## Fase 9: Arquivo HTML Único

### Preparação
- [ ] Minificar JavaScript
- [ ] Minificar CSS
- [ ] Otimizar imagens (se houver)
- [ ] Combinar todos os assets
- [ ] Remover dependências externas (usar CDN)
- [ ] Testar funcionamento completo
- [ ] Gerar arquivo final

### Documentação
- [ ] Criar guia de instalação
- [ ] Criar guia de uso para usuário pessoal
- [ ] Criar guia de uso para admin
- [ ] Criar guia de uso para técnico
- [ ] Criar FAQ
- [ ] Criar guia de troubleshooting

## Fase 10: Testes e Otimização

### Testes Funcionais
- [ ] Testar autenticação pessoal
- [ ] Testar autenticação admin
- [ ] Testar autenticação técnico
- [ ] Testar cadastro de propriedade
- [ ] Testar preenchimento de formulário
- [ ] Testar sincronização online
- [ ] Testar sincronização offline
- [ ] Testar edição até 3h
- [ ] Testar remoção de formulário
- [ ] Testar dashboard e filtros
- [ ] Testar compartilhamento (email/whatsapp)

### Testes de Navegadores
- [ ] Chrome (desktop)
- [ ] Firefox (desktop)
- [ ] Safari (desktop)
- [ ] Edge (desktop)
- [ ] Chrome (mobile)
- [ ] Safari (mobile)
- [ ] Firefox (mobile)

### Otimização
- [ ] Otimizar tamanho do arquivo
- [ ] Otimizar velocidade de carregamento
- [ ] Otimizar uso de memória
- [ ] Otimizar sincronização
- [ ] Testar com conexão lenta
- [ ] Testar com offline prolongado

### Performance
- [ ] Medir tempo de carregamento
- [ ] Medir tempo de sincronização
- [ ] Medir uso de memória
- [ ] Medir tamanho do arquivo
- [ ] Otimizar conforme necessário

## Bugs e Melhorias

(Serão adicionados conforme encontrados)

---

## Resumo de Progresso

- [ ] Fase 1: Autenticação (0%)
- [ ] Fase 2: Cadastro de Propriedades (0%)
- [ ] Fase 3: Google Sheets (0%)
- [ ] Fase 4: Formulário PMTA (0%)
- [ ] Fase 5: Dashboard (0%)
- [ ] Fase 6: Offline-First (0%)
- [ ] Fase 7: Compartilhamento (0%)
- [ ] Fase 8: Configurações (0%)
- [ ] Fase 9: Arquivo Único (0%)
- [ ] Fase 10: Testes (0%)

**Total**: 0% Completo
