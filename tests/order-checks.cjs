const assert = require("node:assert/strict");
const { spawnSync } = require("node:child_process");
const { join } = require("node:path");
const { calculateOrder, validateOrder } = require("../index.js");

const cli = spawnSync(process.execPath, [join(__dirname, "../index.js")], {
  encoding: "utf8",
});
assert.ifError(cli.error);
assert.equal(cli.status, 0);
assert.equal(cli.stderr, "");
assert.equal(
  cli.stdout,
  [
    "Набор стикеров | подытог: 1000 | доставка: 0 | срочность: 0 | итого: 1000",
    "Футболка | подытог: 2400 | доставка: 300 | срочность: 500 | итого: 3200",
    "Ошибка заказа «Значок»: количество должно быть целым числом больше 0",
    "Ошибка заказа «Плакат»: цена должна быть неотрицательным конечным числом",
    "",
  ].join("\n"),
);

const order = {
  productName: "  Тестовый заказ  ",
  unitPrice: 12.25,
  quantity: 3,
  deliveryMethod: "courier",
  isUrgent: false,
};

assert.equal(validateOrder(order), null);
assert.equal(validateOrder({ ...order, unitPrice: 0, quantity: 1 }), null);
assert.deepEqual(calculateOrder(order), {
  subtotal: 36.75,
  deliveryCost: 300,
  urgencyFee: 0,
  total: 336.75,
});
assert.deepEqual(calculateOrder({ ...order, deliveryMethod: "pickup", isUrgent: true }), {
  subtotal: 36.75,
  deliveryCost: 0,
  urgencyFee: 500,
  total: 536.75,
});

for (const productName of ["", " \t\n "]) {
  assert.equal(validateOrder({ ...order, productName }), "название товара не должно быть пустым");
}

for (const unitPrice of [-0.5, NaN, Infinity, -Infinity]) {
  assert.equal(
    validateOrder({ ...order, unitPrice }),
    "цена должна быть неотрицательным конечным числом",
    `Цена ${unitPrice} должна быть отклонена`,
  );
}

for (const quantity of [-1, 0, 0.5, 1.5, NaN, Infinity, -Infinity]) {
  assert.equal(
    validateOrder({ ...order, quantity }),
    "количество должно быть целым числом больше 0",
    `Количество ${quantity} должно быть отклонено`,
  );
}

console.log("Проверки вывода, расчёта и валидации прошли.");
