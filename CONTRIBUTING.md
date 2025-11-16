# Guia de Contribuição

Obrigado por considerar contribuir para o PMTA! Este documento fornece diretrizes e instruções para contribuir ao projeto.

## Código de Conduta

Este projeto adota um Código de Conduta para garantir um ambiente acolhedor para todos. Esperamos que todos os contribuidores sigam este código em todas as interações.

## Como Contribuir

### Reportando Bugs

Antes de criar um relatório de bug, verifique a lista de issues, pois você pode descobrir que o bug já foi reportado. Quando você criar um relatório de bug, inclua o máximo de detalhes possível:

- **Use um título descritivo** para o issue
- **Descreva os passos exatos** que reproduzem o problema
- **Forneça exemplos específicos** para demonstrar os passos
- **Descreva o comportamento observado** e **o que você esperava ver**
- **Inclua screenshots ou GIFs** se possível
- **Mencione sua versão do navegador** e sistema operacional

### Sugerindo Melhorias

Sugestões de melhorias são sempre bem-vindas! Quando criar uma sugestão de melhoria:

- **Use um título descritivo** para a sugestão
- **Forneça uma descrição detalhada** da melhoria sugerida
- **Liste alguns exemplos** de como a melhoria seria útil
- **Mencione outras aplicações** que implementam uma funcionalidade similar

### Pull Requests

- Siga os estilos de código do projeto
- Inclua screenshots e GIFs animados em seus PRs quando apropriado
- Termine todos os arquivos com uma nova linha
- Evite lógica dependente de plataforma

## Guia de Estilo

### Git Commit Messages

- Use o tempo presente ("Add feature" não "Added feature")
- Use o modo imperativo ("Move cursor to..." não "Moves cursor to...")
- Limite a primeira linha a 72 caracteres ou menos
- Referencie issues e pull requests liberalmente após a primeira linha

### JavaScript/TypeScript

- Use `const` por padrão, `let` se você precisar reatribuir
- Use template literals em vez de concatenação de strings
- Use arrow functions quando apropriado

### React

- Use componentes funcionais com hooks
- Mantenha componentes pequenos e focados
- Extraia componentes reutilizáveis para `components/`
- Use TypeScript para tipagem

### CSS/Tailwind

- Use classes Tailwind ao invés de CSS customizado quando possível
- Mantenha a paleta de cores consistente
- Use as variáveis CSS definidas em `index.css`

## Processo de Desenvolvimento

1. **Fork o repositório** e crie uma branch a partir de `main`
2. **Instale as dependências**: `pnpm install`
3. **Faça suas mudanças** seguindo o guia de estilo
4. **Teste suas mudanças**: `pnpm dev`
5. **Commit suas mudanças** com mensagens descritivas
6. **Push para sua fork** e **abra um Pull Request**

## Executando Testes

```bash
# Iniciar servidor de desenvolvimento
pnpm dev

# Build para produção
pnpm build

# Preview do build
pnpm preview
```

## Estrutura de Pastas

Ao adicionar novos componentes ou funcionalidades:

- Componentes React → `client/src/components/`
- Hooks customizados → `client/src/hooks/`
- Páginas → `client/src/pages/`
- Contextos → `client/src/contexts/`
- Utilitários → `client/src/lib/`

## Adicionando Novos Indicadores

Para adicionar um novo indicador ao protocolo:

1. Edite `client/src/pages/Home.tsx`
2. Adicione o indicador no objeto `INDICATORS_DATA`
3. Siga o padrão existente com guia de pontuação completo
4. Atualize o `useAgroecologyAnalysis.ts` se necessário

## Documentação

- Mantenha o README.md atualizado com novas funcionalidades
- Adicione comentários em código complexo
- Documente novos hooks e contextos

## Licença

Ao contribuir para este projeto, você concorda que suas contribuições serão licenciadas sob sua licença MIT.

## Dúvidas?

Sinta-se livre para abrir uma issue com a tag `question` ou entrar em contato com os mantenedores do projeto.

---

Obrigado por contribuir para o PMTA! 🌱
