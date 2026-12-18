# FORGED Community Edition

**Um card game tático de código aberto, para duelos 1v1 no navegador.** Monte sua jogada, dispute a prioridade e responda ao oponente antes que o efeito resolva. Nesta edição, você pode rodar o motor na sua máquina, jogar com dois decks iniciais e criar suas próprias cartas em TypeScript.

[🎮 Jogar o FORGED oficial](https://www.forgedconvergence.online/) · [📖 Wiki do projeto](docs/wiki/README.md) · [🃏 Criar uma carta](docs/wiki/criar-cartas.md) · [🤝 Contribuir](CONTRIBUTING.md)

> **Community Edition = execução local.** O site acima é o jogo oficial. Este repositório tem histórico, instalação e banco separados; não usa contas, dados nem implantação do jogo oficial.

## O jogo por dentro

![Arena 1v1 da Community Edition: tabuleiro, Nexus e mão do jogador](docs/media/arena-1v1.webp)

<table>
<tr>
<td><img src="docs/media/mao-inicial.webp" alt="Seleção das cartas da mão inicial, com curva de mana" width="640"><br><strong>Mão inicial:</strong> escolha o que manter.</td>
<td><img src="docs/media/resultado.webp" alt="Tela de vitória ao final do duelo local" width="640"><br><strong>Resultado:</strong> o servidor confirma a partida.</td>
</tr>
</table>

Capturas de um 1v1 local com contas fictícias, artes provisórias e encerramento por rendição. Confira a [validação da versão](review/VALIDACAO.md).

## Rodar localmente

Você precisa de **Node.js 22 ou 24**, **npm 10 ou 11** e **Docker com Compose**.

```sh
git clone https://github.com/EntropiaEKaos/forged-community.git
cd forged-community
npm ci
npm run alpha:setup
npm run dev
```

1. Abra **http://127.0.0.1:3000** em dois perfis de navegador e crie uma identidade local em cada um. Duas abas do mesmo perfil compartilham a sessão.
2. Em **PvP casual**, crie uma sala com **Emberhold Blitz**. No outro perfil, entre com o código da sala e escolha **Tidecall Control**.
3. Confirme a mão inicial nos dois lados. Para testar o resultado sem jogar até o fim, um jogador pode se render.

O PostgreSQL local usa a porta **55437** e um volume próprio. Não coloque credenciais de produção nem dados de jogadores no ambiente local. OAuth, pagamentos, Ranked e admin não estão disponíveis nesta edição. Não exponha a instância de desenvolvimento à internet.

## Mexer no motor

- [Crie e teste sua primeira carta](docs/wiki/criar-cartas.md), incluindo um exemplo de gatilho que causa dano ao Nexus.
- [Veja a arquitetura](docs/ARCHITECTURE.md) ou rode `npm test` para os testes do motor.
- `npm run community:check` verifica regras de isolamento e animação. `npm run build` compila a aplicação.
- [Guia de contribuição](CONTRIBUTING.md) · [Conduta](CODE_OF_CONDUCT.md) · [Segurança](SECURITY.md).

## Licença

O código próprio e o conteúdo original incluídos nesta edição são disponibilizados sob a [GNU Affero General Public License v3.0](LICENSE) (somente a versão 3). Dependências de terceiros conservam suas próprias licenças; veja [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md). A licença não concede direitos sobre a marca FORGED nem sobre artes ou outros materiais oficiais não incluídos.
