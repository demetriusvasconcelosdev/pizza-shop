export const stages = [
  "Pendente",
  "Em preparo",
  "Em entrega",
  "Entregue",
  "Cancelado",
];
export const transitions = (stage: number) =>
  stage >= 0 && stage < 3 ? [stage + 1, 4] : [];
