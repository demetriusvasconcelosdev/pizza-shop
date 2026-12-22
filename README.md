# Pizza Shop

Advance restaurant orders through preparation, delivery and cancellation.

## Run locally

Install Node 24.18+ and run `npm install`, `npm run dev` or `npm run build` for a type-checked production bundle.

Local order board with sample records. Restaurant authentication and server integration are pending.

## Project structure

`src/domain/orders.ts` owns the model rules. The React screen lives in `src/ui` and the entry point mounts it. Browser integration lives in `src/infrastructure`. The application defines a storage port and validates restored state. React hooks in `src/ui` bind it to the browser adapter.

## Verification

Run `npm test` and `npm run build` with Node 24.18 or newer.

<!-- fluxo -->
## Fluxo da aplicação

Localize o pedido de Margherita e selecione **Em preparo**. O cartão passa a oferecer a próxima etapa de entrega.

**1. Pedido recebido**

![Pedido recebido](docs/fluxo/1.png)

**2. Margherita em preparo**

![Margherita em preparo](docs/fluxo/2.png)
<!-- /fluxo -->
