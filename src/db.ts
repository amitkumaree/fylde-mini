import type { Order, Product, User } from "./types";

/**
 * In-memory stand-in for the real Postgres database, so the task runs with no
 * setup. Treat these arrays as tables. `resetDb()` restores the seed data
 * (the tests call it before each test).
 */
export const db = {
  products: [] as Product[],
  orders: [] as Order[],
  users: [] as User[],
  nextOrderId: 1,
};

const DELIVERY_FEE = "4.99";
export { DELIVERY_FEE };

export function resetDb(): void {
  db.products = [
    { id: 1, name: "Weight loss pen 2.5mg", standardPrice: "149.00", lockPrice: "109.00", vatRate: 0, singlePen: true },
    { id: 2, name: "Weight loss pen 5mg", standardPrice: "199.00", lockPrice: "159.00", vatRate: 0, singlePen: true },
    { id: 3, name: "Vitamin D 1000IU (90 tablets)", standardPrice: "12.00", lockPrice: null, vatRate: 20, singlePen: false },
    { id: 4, name: "Sharps bin", standardPrice: "3.50", lockPrice: null, vatRate: 20, singlePen: false },
  ];
  db.users = [
    { id: "u_alice", name: "Alice", credit: "0.00", referredBy: null },
    { id: "u_bob", name: "Bob", credit: "0.00", referredBy: "u_alice" },
  ];
  db.orders = [
  {
    id: 1,
    userId: "u_alice",
    status: "dispatched",
    lines: [
      { productId: 1, quantity: 1, unitPrice: "149.00" }, // 0% VAT
      { productId: 3, quantity: 1, unitPrice: "12.00" },  // 20% VAT -> 2.00
    ],
    subtotal: "161.00",
    vat: "2.00",
    delivery: "4.99",
    total: "165.99",
    createdAt: new Date("2026-11-26T14:30:00Z"),
    dispatchedAt: new Date("2026-11-27T13:30:00Z"), // 25 days 1 hour before 2026-12-22T14:30:00Z
    paymentId: "pay_1001",
  },
  {
    id: 2,
    userId: "u_bob",
    status: "dispatched",
    lines: [
      { productId: 2, quantity: 1, unitPrice: "159.00" }, // 0% VAT (lockPrice)
      { productId: 4, quantity: 1, unitPrice: "3.50" },   // 20% VAT -> 0.58
    ],
    subtotal: "162.50",
    vat: "0.58",
    delivery: "4.99",
    total: "167.49",
    createdAt: new Date("2026-11-27T14:30:00Z"),
    dispatchedAt: new Date("2026-11-27T15:30:00Z"), // 24 days 23 hours before 2026-12-22T14:30:00Z
    paymentId: "pay_1002",
  },
] satisfies Order[];
  db.nextOrderId = 1;
}

resetDb();
