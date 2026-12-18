import { useState } from "react";
import * as domain from "../domain/orders";
import { useSaved } from "./useSaved";
import { money } from "./money";
import { browserStorage } from "../infrastructure/browserStorage";
export function App() {
  const stages = domain.stages;
  const [orders, set] = useSaved(browserStorage, [
    { id: 1, name: "Margherita", total: 49, stage: 0 },
    { id: 2, name: "Calabresa", total: 55, stage: 1 },
  ]);
  const [filter, pick] = useState("Todas");

  return (
    <>
      <header>
        <b>◈　Pizza Shop</b>
      </header>
      <h1>Pedidos</h1>
      <nav>
        <small>
          Receita entregue •{" "}
          {money(
            orders
              .filter((x) => x.stage === 3)
              .reduce((s, x) => s + x.total, 0),
          )}
        </small>
        <select aria-label="Status" onChange={(e) => pick(e.target.value)}>
          {["Todas", ...stages].map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </nav>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          const f = new FormData(e.currentTarget);
          set([
            {
              id: Date.now(),
              name: String(f.get("pizza")),
              total: Number(f.get("price")),
              stage: 0,
            },
            ...orders,
          ]);
        }}
      >
        <input required name="pizza" placeholder="Pizza" />
        <input
          name="price"
          type="number"
          min="1"
          step=".01"
          required
          placeholder="Valor"
        />
        <button>Novo pedido</button>
      </form>
      {orders
        .filter((x) => filter === "Todas" || filter === stages[x.stage])
        .map((x) => (
          <article key={x.id}>
            <small>{stages[x.stage]}</small>
            <h2>
              {x.name} · {money(x.total)}
            </h2>
            {x.stage < 3 && (
              <nav>
                {domain.transitions(x.stage).map((n) => (
                  <button
                    key={n}
                    onClick={() =>
                      set(orders.map((t) => (t === x ? { ...x, stage: n } : t)))
                    }
                  >
                    {stages[n]}
                  </button>
                ))}
              </nav>
            )}
          </article>
        ))}
    </>
  );
}
