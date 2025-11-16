# Sistema de Produção Agroecológica (SPA) - Arquitetura Técnica

## 📋 Visão Geral

Sistema web standalone (arquivo HTML único) para monitoramento de propriedades agroecológicas com autenticação Google, integração com Google Sheets, suporte offline-first e múltiplos modos de acesso.

## 🏗️ Arquitetura de Acesso

### **Modo 1: Conta Pessoal**
- Login direto com Google
- Acesso completo à planilha pessoal
- Dashboard com todos seus dados
- Sem restrições de funcionalidade

### **Modo 2: Link de Administrador**
- Link permanente gerado pelo admin
- Admin cadastra técnicos (CPF/Senha)
- Técnico acessa com CPF/Senha
- Técnico vê apenas suas propriedades
- Admin pode revogar acesso individual ou do link

### **Modo 3: Técnico Autônomo**
- Mesmo que Conta Pessoal
- Pode ser técnico pessoal ou vinculado a admin

## 📊 Estrutura de Dados

### **Google Sheets - Abas:**

1. **Propriedades**
   - ID (único, gerado automaticamente)
   - Nome da Propriedade
   - CPF da Pessoa de Referência (validado)
   - Nome da Pessoa de Referência
   - Telefone
   - Email (opcional)
   - Município
   - Latitude/Longitude
   - Data de Cadastro
   - Técnico Responsável (se admin)
   - Status (ativo/inativo)

2. **Formulários PMTA**
   - ID Formulário (único)
   - ID Propriedade (referência)
   - Data Preenchimento
   - Técnico
   - Pontuações A1-F4 (17 indicadores)
   - Observações (17 campos)
   - Recomendações
   - Plano de Ação (JSON)
   - Fase Identificada
   - Pontuação Total
   - Status (ativo/removido)
   - Data Criação
   - Data Última Edição
   - Timestamp Sincronização

3. **Técnicos (Admin)**
   - ID Técnico
   - CPF
   - Nome
   - Email
   - Senha (hash)
   - Data Cadastro
   - Status (ativo/inativo)
   - Data Último Acesso

4. **Links Admin**
   - ID Link
   - Hash Único
   - Admin Email
   - Data Criação
   - Status (ativo/inativo)
   - Data Revogação

5. **Estatísticas (Agregadas)**
   - ID Propriedade
   - Última Pontuação
   - Fase Atual
   - Histórico de Fases
   - Pontos Fortes (agregados)
   - Desafios (agregados)

## 🔐 Fluxo de Autenticação

```
┌─────────────────────────────────────────────────────────┐
│ Usuário acessa app.html                                 │
└────────────────────┬────────────────────────────────────┘
                     │
        ┌────────────┴────────────┐
        │                         │
    ┌───▼────┐          ┌────────▼──────┐
    │ Pessoal│          │ Link Admin    │
    └───┬────┘          └────────┬──────┘
        │                        │
    ┌───▼──────────────┐    ┌────▼──────────┐
    │ Google OAuth     │    │ Validar Link  │
    │ (gapi.auth2)     │    │ + CPF/Senha   │
    └───┬──────────────┘    └────┬──────────┘
        │                        │
    ┌───▴────────────────────────┴───┐
    │ Gerar/Recuperar Planilha       │
    │ Carregar dados do IndexedDB    │
    └───┬────────────────────────────┘
        │
    ┌───▴────────────────┐
    │ Dashboard/Formulário│
    └────────────────────┘
```

## 💾 Armazenamento Local

### **IndexedDB (Offline-First)**
- Propriedades (cache)
- Formulários (cache + fila de sincronização)
- Técnicos (cache, apenas admin)
- Timestamp última sincronização
- Fila de ações pendentes

### **LocalStorage**
- Token Google (refresh)
- Modo de acesso (pessoal/admin)
- Preferências do usuário
- Link admin (se aplicável)

## 🔄 Sincronização

### **Automática (Sempre que possível)**
1. Ao salvar formulário
2. Ao remover formulário
3. Ao editar formulário (até 3h)
4. Ao conectar à internet (se offline)

### **Detecção de Conexão**
- `navigator.onLine`
- Tentativa de fetch para Google Sheets API
- Fila de sincronização para offline

### **Conflito de Edição**
- Timestamp de última edição
- Limite de 3 horas para editar
- Aviso ao usuário se tentar editar após 3h

## 📱 Funcionalidades Principais

### **Cadastro de Propriedades**
- ID gerado automaticamente (UUID v4)
- CPF validado (algoritmo mod 11)
- Georeferenciamento:
  - Automático: Geolocation API
  - Manual: Lat/Long input
- Busca por CPF/Nome/Município

### **Formulário PMTA**
- 17 indicadores em 6 dimensões
- Cálculo automático de pontuação
- Identificação de fase (0-5)
- Múltiplos formulários por propriedade
- Edição até 3 horas
- Remoção (marca como "removida", não apaga)

### **Dashboard**
- Filtros:
  - Por Propriedade
  - Por Município
  - Por Período (data início/fim)
  - Por Fase (individual ou agrupada)
- Gráficos:
  - Distribuição por fase
  - Evolução temporal
  - Pontos fortes/desafios agregados
  - Radar de desempenho

### **Compartilhamento**
- **Email**: Enviar PDF via Gmail (Google API)
- **WhatsApp**: Abrir app com link (WhatsApp Web)
- **PDF Local**: Download do relatório

### **Painel Admin**
- Gerenciar técnicos (CRUD)
- Gerar/revogar links
- Visualizar estatísticas gerais
- Exportar dados em lote

## 🛠️ Stack Tecnológico

- **Frontend**: Vanilla JavaScript (sem dependências externas)
- **Autenticação**: Google Identity Services (gapi)
- **API**: Google Sheets API v4
- **Armazenamento**: IndexedDB + LocalStorage
- **Offline**: Service Worker + Cache API
- **PDF**: html2pdf.js (CDN)
- **Gráficos**: Chart.js (CDN)
- **Validação**: Regex (CPF, Email, etc)
- **Geolocalização**: Geolocation API

## 📦 Estrutura de Arquivo Único

```html
<!DOCTYPE html>
<html>
<head>
  <!-- Meta tags, estilos CSS inline -->
</head>
<body>
  <!-- HTML estrutura -->
  
  <script>
    // Toda a lógica JavaScript
    // - Autenticação
    // - Gerenciamento de dados
    // - Sincronização
    // - UI/UX
  </script>
  
  <script src="https://cdn.jsdelivr.net/..."></script> <!-- CDNs externas -->
</body>
</html>
```

## 🔐 Segurança

- Google OAuth para autenticação
- Validação de CPF
- Hash de senha (bcrypt simulado com crypto.subtle)
- CORS habilitado para Google Sheets
- Dados sensíveis em IndexedDB (local)
- Sem armazenamento de senhas em texto plano

## 📈 Próximas Fases

1. ✅ Autenticação Google OAuth
2. ✅ Cadastro de Propriedades
3. ✅ Google Sheets Integration
4. ✅ Formulário PMTA
5. ✅ Dashboard + Filtros
6. ✅ Offline-First + Sincronização
7. ✅ Compartilhamento (Email/WhatsApp)
8. ✅ Arquivo HTML Único
9. ✅ Testes e Otimização

## 📝 Notas Importantes

- Arquivo será ~500KB (minificado)
- Compatível com navegadores modernos (Chrome, Firefox, Safari, Edge)
- Funciona offline com Service Worker
- Sincroniza automaticamente ao conectar
- Sem backend necessário (apenas Google APIs)
- Escalável para milhares de propriedades

---

**Data**: 09/11/2025
**Status**: Em Desenvolvimento
