import "./style.css";
import React, { useState, useEffect } from "react";
import { createRoot } from "react-dom/client";

function useSaved<T>(name: string, initial: T) {
  const [state, set] = useState<T>(
    () => JSON.parse(localStorage.getItem(name) || "null") ?? initial,
  );
  useEffect(
    () => localStorage.setItem(name, JSON.stringify(state)),
    [name, state],
  );
  return [state, set] as const;
}
function money(amount: number) {
  return amount.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}
function App() {
  const stages = [
    "Pendente",
    "Em preparo",
    "Em entrega",
    "Entregue",
    "Cancelado",
  ];
  const [orders, set] = useSaved("pizzas", [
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
                {[x.stage + 1, 4].map((n) => (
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
createRoot(document.getElementById("root")!).render(<App />);
