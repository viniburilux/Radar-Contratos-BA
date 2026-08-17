# Leitura estratégica — Radar-Contratos-BA

**Data:** 17 de agosto de 2026  |  **Repositório:** [Radar-Contratos-BA](https://github.com/viniburilux/Radar-Contratos-BA)  |  **Autor:** Manus AI

> Este documento é uma auditoria de inventário e potencial. Ele não altera o código existente e não afirma que funcionalidades foram executadas ou validadas quando isso não aparece na evidência observada.

## Síntese executiva

Pequeno repositório contendo um componente React (App.jsx) que renderiza um dashboard visual estático sobre contratos de artistas na Bahia (jan–abr/2026). O código inclui dados embutidos (const DATA), uso de Recharts para gráficos, duas variantes do componente (versão modernizada e original), README e licença MIT. Não há pipeline de ingestão, testes, CI/CD, nem arquivos de configuração de build ou dependências.

## Domínio e propósito aparente

Visualização analítica de contratações artísticas públicas (Inexigibilidade de Licitação, Modalidade 9) no estado da Bahia, com foco em transparência e narrativa visual dos maiores cachês, municípios e artistas contratados entre janeiro e abril de 2026. O artefato é um componente front-end pensado para integração em projetos React.

## Indicadores do snapshot

| Indicador | Valor |
|---|---:|
| Arquivos contabilizados | 4 |
| Tamanho no snapshot | 45261 bytes |
| Último commit observado | 369f7b9c9f712fa3cb44e2ad1bd085a75f592cfa	2026-04-20T22:12:29-04:00	Initial commit: Radar de Contratos BA - Versão Modernizada v2.0 |
| Prioridade sugerida | alta |

## Evidências observadas

- Presença dos arquivos App.jsx (24.599 bytes) e App_Original.jsx (17.339 bytes) contendo um constante DATA com valores agregados e listas (top_municipios, top_artistas, top_caches, por_mes) cobrindo Jan–Abr/2026.
- README.md descreve objetivo, escopo temporal (Janeiro a Abril de 2026), métricas agregadas (Valor Total R$160.4M, Contratos 1.325, Municípios 150) e instrução explícita: 'Copie o arquivo App.jsx para sua estrutura de componentes' e 'npm install recharts'.
- Metadados do GitHub: repositório público (isPrivate: false), criado em 2026-04-21, branch default master, último commit 'Initial commit: Radar de Contratos BA - Versão Modernizada v2.0' em 2026-04-20.
- README e badges que afirmam 'Status: Live_Data' e tecnologias (React + Recharts).
- LICENSE contém licença MIT.
- Não há package.json, scripts de build, nem arquivos de CI (ex.: .github/workflows) no dossiê fornecido.
- O código formata valores com funções fmt e fmtFull e contém UI styling inline (glassmorphism, cores em constantes COLORS).
- Existem duas versões do mesmo componente (App.jsx e App_Original.jsx), indicando iteração/variantes de UI.

## Ativos e capacidades

- Componente React autossuficiente (App.jsx) pronto para ser copiado e renderizado em um projeto React existente.
- Visualizações implementadas com Recharts (BarChart, LineChart, AreaChart, Tooltip, ResponsiveContainer etc.).
- Dataset estático embutido (DATA) com agregações por mês, ranking de municípios, artistas e cachês individuais — útil como mock/demonstrador ou seed de UI.
- Funções utilitárias para formatação monetária e abreviação de valores (fmt, fmtFull).
- Estética e identidade visual definidas (paleta COLORS, design glassmorphism, mobile-first declarado no README).
- Licença permissiva (MIT) permitindo reuso e adaptação do código.
- Versão alternativa (App_Original.jsx) que permite comparação entre iterações de design/UX.

## Maturidade observável

Baixa a moderada. Evidência indica um protótipo/compontente UI com dados estáticos e foco em apresentação visual. Não há evidência de automação de ingestão (ETL), testes automatizados, configuração de build (package.json, bundler) ou infraestrutura de deploy. Ausência de CI/CD, documentação técnica de pipeline e governança de dados implicam que o projeto não está pronto para produção e funciona majoritariamente como um demonstrador visual.

## Potencial de aproveitamento

- Reutilizar o componente como peça de front-end no ecossistema LuxVerso/GhostWorks para apresentar dados públicos de contratações como widget ou página editorial.
- Converter a constante DATA em um contrato de dados (JSON/CSV) e integrar a fonte PNCP por meio de um pipeline ETL para atualizar os dashboards automaticamente.
- Usar os gráficos e design como base para uma biblioteca de componentes visuais (design system) focada em visualizações de transparência pública.
- Aproveitar os dados agregados como dataset inicial para análises exploratórias, pipelines de normalização (deduplicação de nomes) e modelos de detecção de anomalias (ex.: cachês atípicos).
- Transformar em um microproduto: adicionar API simples que alimenta o componente e disponibilizar visualizações embutidas (embed) para veículos/portais de transparência.

## Riscos e lacunas

- Dados estáticos embutidos sem metadados de origem ou versão — falta de rastreabilidade e proveniência do PNCP (e.g., consulta, filtros, critérios de extração). (evidência: DATA constante no código e README sem scripts de ingestão).
- Ausência de package.json, lockfile ou instruções de ambiente que garantam reprodutibilidade do build; README apenas indica instalar 'recharts' e copiar App.jsx (evidência: falta de arquivos de configuração).
- Nenhum teste automatizado ou suite de qualidade de código (evidência: não há pasta de testes, nem arquivos de config).
- Sem CI/CD ou instruções de deploy — não há como validar integrações nem promover para produção de forma reprodutível (evidência: ausência de .github/workflows, Dockerfile, scripts npm).
- Governança de dados insuficiente: sem licenciamento da fonte de dados, sem descrição de campos, sem tratamento/anonimização (inseguro se houver PII). (inference suportada por ausência de documentação).
- Qualidade dos dados/deduplicação: variações de strings para o mesmo artista ('PABLO', 'PABLO, A VOZ ROMÂNTICA', 'PABLO A VOZ ROMANTICA') sugerem normalização pendente. (evidência: itens em top_caches).
- Segurança e privacidade: não há menção a validações de entrada, sanitização, ou requisitos de segurança; componente assume dados confiáveis. (evidência: código usa DATA estático e não há tratamento de input externo).
- Acessibilidade e internacionalização não abordadas (inference a partir de ausência de atributos ARIA e localização dinâmica).
- Escalabilidade: elemento frontend sem backend/endpoint significa manutenção manual dos dados e limitação para atualizações em tempo real.

## Próximos passos recomendados

- Adicionar package.json mínimo e lockfile (npm init) declarando dependências (react, recharts) e scripts de dev/build para reprodutibilidade.
- Extrair DATA para arquivos de dados separados (data/data.json ou CSV) e documentar o esquema dos campos (README ou docs/schema.md) com proveniência (query PNCP, data extraction date, filtros usados).
- Criar script de ingestão ETL (Python/Node) que consulte PNCP, normalize campos (names normalization, município, datas), gere agregações e salve artefatos versão-ados (parquet/JSON) com metadados de processamento.
- Implementar testes unitários e de snapshot para o componente React e testes de integração para o pipeline de dados; adicionar linters (ESLint) e formatação (Prettier).
- Configurar CI (GitHub Actions) para: instalar dependências, rodar testes, construir artefato e publicar preview (por exemplo, GitHub Pages ou Vercel preview).
- Adicionar documentação de governança: licenciamento dos dados originais, políticas de retenção, análise de risco de privacidade e lista de campos considerados sensíveis.
- Projetar e aplicar normalização de entidades (artistas, municípios) e um dicionário de dados; considerar regras de fuzzy matching para unificação de nomes.
- Criar endpoint API (serverless ou simples REST) que entregue os dados processados para múltiplos consumidores e permita atualizações periódicas (cron).
- Fazer revisão de segurança (dependency audit) e implementar validação/sanitização para qualquer ingestão de dados externos; adicionar checagens automatizadas de vulnerabilidades no CI.
- Adicionar guidelines de acessibilidade (WCAG) e i18n minimal (uso de Intl já presente para moeda, mas externalizar textos para arquivos de tradução).
- Publicar uma demo pública (deploy) com instruções claras de instalação e exemplo de integração (embed), e versionar releases para rastreabilidade.

## Método e limites

A leitura foi feita sobre um snapshot de profundidade 1 e sobre arquivos textuais selecionados por relevância estrutural, incluindo README, manifests e amostras de código. Dependências, notebooks, binários, dados grandes e integrações externas podem exigir uma rodada posterior de execução controlada. Nenhum código do repositório foi executado durante a auditoria.

**Fonte primária:** [Radar-Contratos-BA](https://github.com/viniburilux/Radar-Contratos-BA)
