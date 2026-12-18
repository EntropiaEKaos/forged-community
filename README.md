# FORGED Community Edition — alpha jogável localmente

Esta é a edição comunitária do FORGED, com 1v1 casual para rodar localmente. O repositório é independente do jogo oficial: não inclui automação de deploy, contas nem banco de dados da hospedagem oficial.

## Playable alpha quick start

Requisitos: Node.js 22 ou 24, npm 10 ou 11 e Docker com Compose. Rode na raiz:

```sh
npm ci
npm run alpha:setup
npm run dev
```

Abra **http://127.0.0.1:3000**. Crie duas identidades locais em dois perfis do navegador, não em duas abas do mesmo perfil. Em **PvP casual**, o primeiro jogador cria a sala com **Emberhold Blitz** e o segundo entra com o código e **Tidecall Control**. Ambos confirmam a mão inicial. Para conferir o final, um jogador pode se render após a partida começar.

O banco novo usa o volume Docker da edição comunitária em **127.0.0.1:55437**, e o servidor aceita apenas essa configuração local. Não copie o arquivo `.env` de produção nem restaure bases com jogadores reais. O serviço é apenas para loopback; não exponha as credenciais de teste. A instalação inicial baixa dependências do npm e a imagem PostgreSQL. O build não busca fontes externas. OAuth, Mercado Pago, Ranked e admin não são acessíveis nesta edição comunitária.

## Verificação e contribuição

- `npm run community:check`: testes do isolamento local e da animação nativa.
- `npm run build`: build do candidato. Para executar o build: `npm start`.
- [Contribuir](CONTRIBUTING.md) · [Conduta](CODE_OF_CONDUCT.md) · [Segurança](SECURITY.md).
- A edição inclui artes geométricas provisórias em vez das artes oficiais. O modo 1v1 casual desta versão tem dois decks.
- [Validação da versão](review/VALIDACAO.md).

## Licença

O código próprio e o conteúdo original incluídos nesta edição são disponibilizados sob a [GNU Affero General Public License v3.0](LICENSE) (somente a versão 3). Dependências de terceiros conservam suas próprias licenças; veja [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md). A licença não concede direitos sobre a marca FORGED nem sobre artes ou outros materiais oficiais não incluídos.
