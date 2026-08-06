# Cardápio Digital Refatorado - TODO

## Arquitetura e Segurança

- [x] Schema de banco de dados com tabelas (products, orders, order_items, users)
- [ ] Aplicar migração SQL no banco via webdev_execute_sql
- [x] Estrutura de autenticação JWT com cookies HttpOnly, Secure e SameSite
- [x] Validação Zod em todas as procedures tRPC
- [ ] Rate limiting no Express
- [ ] Headers de segurança HTTP (CSP, X-Frame-Options, HSTS)
- [ ] Proteção contra CSRF com tokens
- [ ] Sanitização de inputs contra XSS (sanitizer no servidor)
- [x] Queries parametrizadas via Drizzle ORM (estrutura base)
- [ ] Tipagem correta de funcoes de persistencia (remover any)
- [ ] Testes de criacao/listagem de pedidos com banco

## Front-end (React)

- [x] Componente MenuCard para exibição de produtos (estrutura base)
- [ ] Componente CategoryNav para navegação por categorias
- [ ] Componente Cart com contador e resumo
- [ ] Componente ComplementModal para seleção de complementos
- [ ] Componente DrinkModal para seleção de bebidas
- [ ] Componente OrderForm com observações
- [ ] Página Home com layout fiel ao original
- [ ] Integração com tRPC para carregar produtos
- [ ] Integração com tRPC para enviar pedidos

## Back-end (tRPC + Express)

- [ ] Procedure publicProcedure para listar produtos
- [ ] Procedure publicProcedure para listar complementos
- [ ] Procedure publicProcedure para listar bebidas
- [ ] Procedure protectedProcedure para criar pedido
- [ ] Procedure protectedProcedure para listar pedidos do usuário
- [ ] Procedure adminProcedure para criar produto
- [ ] Procedure adminProcedure para editar produto
- [ ] Procedure adminProcedure para deletar produto
- [ ] Procedure adminProcedure para listar todos os pedidos
- [ ] Integração com WhatsApp API para notificação de pedido
- [ ] Notificação ao dono via notifyOwner()

## Painel Administrativo

- [ ] Dashboard com estatísticas de pedidos
- [ ] CRUD de produtos (adicionar, editar, remover)
- [ ] Visualização de pedidos recebidos
- [ ] Filtros por data e status
- [ ] Exportação de pedidos

## Testes (Vitest)

- [x] Teste de autenticação (logout com limpeza de cookies)
- [ ] Teste de criação de pedido com validação
- [ ] Teste de validação de inputs com Zod
- [ ] Teste de rate limiting
- [ ] Teste de proteção de rotas admin
- [ ] Teste de XSS prevention
- [ ] Teste de SQL injection prevention

## Segurança (NIST/OWASP)

- [ ] A01:2021 - Broken Access Control (protectedProcedure, adminProcedure)
- [ ] A03:2021 - Injection (Zod validation, Drizzle ORM)
- [ ] A05:2021 - Security Misconfiguration (headers HTTP)
- [ ] A07:2021 - Cross-Site Scripting (sanitização)
- [ ] NIST SP 800-53: AC-2 (Account Management), SC-7 (Boundary Protection)

## Deploy e CI/CD

- [ ] GitHub Actions para testes automatizados
- [ ] Linting com ESLint
- [ ] Type checking com TypeScript
- [ ] SAST com SonarQube ou Snyk
- [ ] Checkpoint antes de PR

## Documentação

- [ ] README com instruções de setup
- [ ] Documentação de API (tRPC endpoints)
- [ ] Guia de segurança
- [ ] Changelog com mudanças de segurança
