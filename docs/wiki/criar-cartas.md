# Crie sua primeira carta no motor do FORGED

Vamos criar a **Brasa Aprendiz**: unidade Emberhold, custa 2, tem 2 de poder e 2 de vida e causa 1 de dano ao Nexus inimigo quando entra em jogo.

Trabalhe numa branch da Community Edition. Para testar a regra do motor, basta instalar as dependências com `npm ci`; não é necessário abrir o jogo ou iniciar o PostgreSQL. Para testar no navegador, siga a [instalação local](../../README.md#rodar-localmente). O painel de administração não está disponível nesta edição.

## 1. Defina a carta

Crie `src/game/cards/tutorial.ts`:

```ts
import type { CardDef } from "../types";

export const TUTORIAL_CARDS: Record<string, CardDef> = {
  tutorial_brasa_aprendiz: {
    defId: "tutorial_brasa_aprendiz",
    name: "Brasa Aprendiz",
    region: "Emberhold",
    type: "Unit",
    cost: 2,
    power: 2,
    health: 2,
    rarity: "Common",
    emoji: "🔥",
    keywords: [],
    description: "Ao ser invocada: cause 1 de dano ao Nexus inimigo.",
    trigger: {
      when: "onSummon",
      effect: { kind: "damageNexus", amount: 1, target: "none" },
    },
  },
};
```

A chave do objeto e o `defId` devem ser iguais. Use um identificador único com letras minúsculas, números e underscores. `description` é o texto para quem joga; quem aplica a regra é a combinação de `trigger` e `effect`. Aqui, `target: "none"` quer dizer que o jogador não precisa escolher um alvo: o efeito já identifica o Nexus inimigo.

## 2. Registre e valide

Em [`src/game/cards.ts`](../../src/game/cards.ts), importe `TUTORIAL_CARDS` de `./cards/tutorial` e adicione `...TUTORIAL_CARDS,` dentro de `CARDS`. Procure primeiro pelo novo ID no repositório: uma chave repetida pode sobrescrever outra carta.

Crie `src/game/tutorial-card.test.ts`:

```ts
import assert from "node:assert/strict";
import { validateAuthorableCardWithSemanticTypes } from "./semantic-card-type-authoring";
import { getCard } from "./cards";
import { createCustomGame, playUnit } from "./engine";

const id = "tutorial_brasa_aprendiz";
const card = getCard(id);
assert.equal(validateAuthorableCardWithSemanticTypes(card).ok, true);

const deck = {
  id: "tutorial",
  name: "Tutorial",
  cards: Array<string>(20).fill("ember_whelp"),
}; // Deck sintético do teste, não é um deck legal de PvP.
const state = createCustomGame("Tutorial", deck, deck, {
  skipMulligan: true,
  playerGoesFirst: true,
});
state.players.player.hand = [{ instanceId: "tutorial_1", defId: id }];
state.players.player.mana = 2;
state.players.player.maxMana = 2;
const nexusBefore = state.players.ai.nexusHealth;
const after = playUnit(state, "player", "tutorial_1");

assert.equal(after.players.player.mana, 0);
assert.equal(after.players.ai.nexusHealth, nexusBefore - 1);
console.log("Brasa Aprendiz: carta válida, custo pago e efeito resolvido.");
```

```sh
node --import tsx src/game/tutorial-card.test.ts
node --import tsx src/game/card-authoring-roundtrip.test.ts
npm run typecheck
```

## 3. Experimente no 1v1 local

Em [`src/game/decks.ts`](../../src/game/decks.ts), no deck `ember_aggro` (**Emberhold Blitz**), troque **uma** ocorrência de `ember_herald` por `tutorial_brasa_aprendiz`. Assim você mantém a quantidade de cartas e a região do deck. Reinicie o app local, abra dois perfis separados do navegador e comece **uma sala nova** com Emberhold Blitz contra Tidecall Control. Jogue a carta e confira o custo e o dano. Em uma partida normal a carta precisa ser comprada; o teste anterior força a mão e dá um resultado repetível.

## 4. Vá além da unidade

| Quero criar… | Onde olhar |
| --- | --- |
| Um feitiço com alvo | `spell`, `speed` e os tipos `CardEffect` e `TargetKind` em [`types.ts`](../../src/game/types.ts) |
| Um gatilho | Eventos por tipo em [`trigger-contract.ts`](../../src/game/trigger-contract.ts) |
| Uma palavra-chave | Nomes e restrições em [`keywords.ts`](../../src/game/keywords.ts) |
| Uma Estrutura, um Ritual ou uma Armadilha | Tipos estruturais e convenções em [tipos de carta](../CARD_TYPES.md) |

Para uma carta com alvo, teste também o caso que **não** deve funcionar: alvo ausente ou inválido, mana insuficiente ou uma janela em que o feitiço não é permitido. Não crie um novo `kind` só no objeto da carta: novas mecânicas precisam de suporte e testes no motor. Envie a definição e os testes juntos no PR, sem dependência de contas, banco ou artes oficiais.
