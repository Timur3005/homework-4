export type DeliveryMethod = "pickup" | "courier";

export interface Order {
  productName: string;
  unitPrice: number;
  quantity: number;
  deliveryMethod: DeliveryMethod;
  isUrgent: boolean;
}

export function calculateOrder(order: Order) {
  const subtotal = order.unitPrice * order.quantity;
  const deliveryCost = order.deliveryMethod === "courier" ? 300 : 0;
  const urgencyFee = order.isUrgent ? 500 : 0;
  const total = subtotal + deliveryCost + urgencyFee;

  return { subtotal, deliveryCost, urgencyFee, total };
}

export function validateOrder(order: Order): string | null {
  if (order.productName.trim() === "") {
    return "название товара не должно быть пустым";
  }
  if (!Number.isFinite(order.unitPrice) || order.unitPrice < 0) {
    return "цена должна быть неотрицательным конечным числом";
  }
  if (!Number.isInteger(order.quantity) || order.quantity <= 0) {
    return "количество должно быть целым числом больше 0";
  }

  return null;
}

export function printOrder(order: Order): void {
  const error = validateOrder(order);
  if (error !== null) {
    console.log(`Ошибка заказа «${order.productName}»: ${error}`);
    return;
  }

  const { subtotal, deliveryCost, urgencyFee, total } = calculateOrder(order);
  console.log(
    `${order.productName} | подытог: ${subtotal} | доставка: ${deliveryCost} | срочность: ${urgencyFee} | итого: ${total}`,
  );
}

if (require.main === module) {
  const orders: Order[] = [
    { productName: "Набор стикеров", unitPrice: 250, quantity: 4, deliveryMethod: "pickup", isUrgent: false },
    { productName: "Футболка", unitPrice: 1200, quantity: 2, deliveryMethod: "courier", isUrgent: true },
    { productName: "Значок", unitPrice: 150, quantity: 0, deliveryMethod: "pickup", isUrgent: false },
    { productName: "Плакат", unitPrice: -100, quantity: 1, deliveryMethod: "courier", isUrgent: false },
  ];

  for (const order of orders) {
    printOrder(order);
  }
}
