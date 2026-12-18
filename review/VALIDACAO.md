# Validação — 18 de dezembro de 2026

- FORGED Cloud oficial consultado separadamente: release 2.97.0, commit `fa31e969970f`. Não foi alterado pela preparação desta cópia.
- Instalação limpa com Node 24.24.0 e npm 11.21.3; PostgreSQL 17.12 local com base nova, sem usar Docker durante a certificação. O guia oferece Compose; esse caminho não foi executado aqui.
- A aplicação compilou e rodou em loopback. Saúde: `ready` com banco disponível. Respostas 404 verificadas em produtos de pagamento, OAuth Google, início de login por e-mail, Ranked e estatísticas admin.
- Duas sessões independentes de Chrome for Testing, 1440×1000: Emberhold Blitz contra Tidecall Control, lobby, mulligan, fases iniciais, reconexão e resultado nos dois lados por rendição confirmada. Estado v1 → v9. Não foi uma partida até dano letal.
- Sem GSAP no pacote instalado. Testes focados de isolamento/animação e checagem TypeScript passaram. 19 gráficos versionados foram substituídos e 61 caminhos de arte de cartas recebem formas geométricas.
- A cópia não inclui implantação, credenciais nem dados da hospedagem oficial. O código próprio e o conteúdo original distribuído são licenciados conforme o arquivo [LICENSE](../LICENSE).
