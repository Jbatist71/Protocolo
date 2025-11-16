# SPA - Sistema de Produção Agroecológica

Arquivo HTML único standalone para monitoramento de propriedades agroecológicas com autenticação Google, integração com Google Sheets, suporte offline-first e múltiplos modos de acesso.

## 🚀 Como Usar

1. **Baixar o arquivo** `index.html`
2. **Abrir em um navegador** (Chrome, Firefox, Safari, Edge)
3. **Escolher modo de acesso**:
   - Conta Pessoal (Google OAuth)
   - Link de Administrador (CPF + Senha)

## 📋 Funcionalidades

- ✅ Autenticação Google OAuth
- ✅ Login com Link de Administrador
- ✅ Cadastro de Propriedades
- ✅ Georeferenciamento (automático + manual)
- ✅ Formulário PMTA
- ✅ Dashboard com Estatísticas
- ✅ Sincronização Offline-First
- ✅ Compartilhamento (Email, WhatsApp, PDF)
- ✅ Painel Admin

## 🔧 Requisitos

- Navegador moderno (Chrome 90+, Firefox 88+, Safari 14+, Edge 90+)
- Conexão com internet (para sincronização)
- Conta Google (para autenticação)

## 📱 Responsividade

Funciona perfeitamente em:
- Desktop (1920px+)
- Tablet (768px - 1024px)
- Mobile (até 768px)

## 🔐 Segurança

- Dados armazenados localmente (IndexedDB + LocalStorage)
- Autenticação via Google OAuth
- Validação de CPF
- Sem armazenamento de senhas em texto plano

## 📊 Estrutura de Dados

### Google Sheets (Abas)
1. **Propriedades** - Cadastro de propriedades
2. **Formulários** - Preenchimentos PMTA
3. **Técnicos** - Gestão de técnicos (admin)
4. **Links** - Gerenciamento de links (admin)
5. **Estatísticas** - Dados agregados

## 🎯 Modos de Acesso

### Conta Pessoal
- Login direto com Google
- Acesso completo à planilha
- Dashboard com todos os dados
- Sem restrições

### Link de Administrador
- Link permanente gerado pelo admin
- Técnico acessa com CPF + Senha
- Vê apenas suas propriedades
- Admin pode revogar acesso

## 💾 Armazenamento

- **IndexedDB**: Cache de dados + fila de sincronização
- **LocalStorage**: Token Google + preferências
- **Google Sheets**: Banco de dados principal

## 🔄 Sincronização

- Automática ao conectar à internet
- Fila de sincronização para offline
- Detecção de conflitos de edição
- Limite de 3 horas para editar

## 📧 Compartilhamento

- **Email**: Via Gmail (Google API)
- **WhatsApp**: Abrir app com link
- **PDF**: Download local

## 🆘 Suporte

Para dúvidas ou problemas, consulte a documentação ou abra uma issue no repositório.

---

**Versão**: 1.0.0
**Última Atualização**: 09/11/2025
