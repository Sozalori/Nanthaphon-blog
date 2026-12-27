import axios from "axios";

const api = axios.create({ baseURL: "http://localhost:3001" });

async function findProductByCode(code) {
  const singles = await api.get("/singles", { params: { code } });
  if (singles.data.length > 0) {
    return { type: "singles", product: singles.data[0] };
  }
  const boosters = await api.get("/boosters", { params: { code } });
  if (boosters.data.length > 0) {
    return { type: "boosters", product: boosters.data[0] };
  }
  return null;
}

export async function placeOrder({ user, items, customer, payment, shippingFee }) {
  const checked = [];
  for (const item of items) {
    const found = await findProductByCode(item.product.code);
    const name = item.product.name;
    if (!found || found.product.status === "draft") {
      throw new Error(`${name} is no longer available.`);
    }
    if (found.product.stock === 0) {
      throw new Error(`${name} is out of stock.`);
    }
    if (found.product.stock < item.quantity) {
      throw new Error(`Only ${found.product.stock} left for ${name}.`);
    }
    checked.push({ type: found.type, product: found.product, quantity: item.quantity });
  }

  const orderItems = checked.map((entry) => ({
    type: entry.type,
    code: entry.product.code,
    name: entry.product.name,
    set: entry.product.set,
    image: entry.product.image,
    price: entry.product.price,
    quantity: entry.quantity,
  }));
  const subtotal = orderItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  for (const entry of checked) {
    await api.patch(`/${entry.type}/${entry.product.id}`, {
      stock: entry.product.stock - entry.quantity,
    });
  }

  const response = await api.post("/orders", {
    orderNumber: `AK-${String(Date.now()).slice(-8)}`,
    userId: user.id,
    createdAt: new Date().toISOString(),
    customer,
    payment,
    items: orderItems,
    subtotal,
    shippingFee,
    total: subtotal + shippingFee,
    status: "pending",
  });
  return response.data;
}

export async function fetchOrderById(id) {
  const response = await api.get(`/orders/${id}`);
  return response.data;
}

export async function fetchMyOrders(userId) {
    const response = await api.get("/orders", { params: { userId, _sort: "id", _order: "desc" } });
    return response.data;
  }
  
  export async function fetchAllOrders() {
    const response = await api.get("/orders", { params: { _sort: "id", _order: "desc" } });
    return response.data;
  }
  
  export async function updateOrderStatus(id, status) {
    const response = await api.patch(`/orders/${id}`, { status });
    return response.data;
  }