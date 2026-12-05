import test from "node:test";
import assert from "node:assert/strict";
import { totals, useStore, lineKey } from "../src/lib/store";
import { products, looks, getProduct, variantStock } from "../src/data/catalog";
test("catalog has thirty unique products and six valid looks", () => {
  assert.equal(products.length, 30);
  assert.equal(new Set(products.map((p) => p.slug)).size, 30);
  assert.equal(looks.length, 6);
  looks.forEach((l) => l.ids.forEach((id) => assert.ok(getProduct(id))));
});
test("bundle discount requires all three pieces and follows quantity", () => {
  const lines = looks[0].ids.map((id) => ({
    id,
    qty: 2,
    size: "M",
    color: getProduct(id).colors[0],
    bundle: looks[0].name,
  }));
  const full = totals(lines);
  assert.equal(full.discount, Math.round(full.subtotal * 0.1));
  assert.equal(totals(lines.slice(1)).discount, 0);
  assert.equal(
    totals(lines.map((l, i) => ({ ...l, qty: i === 0 ? 1 : 2 }))).discount,
    full.discount / 2,
  );
});
test("cart validates stock across individual and bundle lines atomically", () => {
  useStore.setState({ lines: [] });
  const p = products[0];
  assert.equal(variantStock(p, "XS", p.colors[0]), 0);
  assert.equal(
    useStore
      .getState()
      .add([{ id: p.id, size: "XS", color: p.colors[0], qty: 1 }]),
    false,
  );
  assert.equal(
    useStore
      .getState()
      .add([{ id: p.id, size: "M", color: p.colors[0], qty: 8 }]),
    true,
  );
  assert.equal(
    useStore
      .getState()
      .add([
        { id: p.id, size: "M", color: p.colors[0], qty: 1, bundle: "test" },
      ]),
    false,
  );
  assert.equal(useStore.getState().lines.length, 1);
  const l = useStore.getState().lines[0];
  useStore.getState().quantity(lineKey(l), 99);
  assert.equal(useStore.getState().lines[0].qty, 8);
  useStore.getState().clear();
});

test("different sizes of one bundle piece do not discount an incomplete extra look", () => {
  const look = looks[0];
  const lines = look.ids.map((id) => ({
    id,
    qty: 1,
    size: "M",
    color: getProduct(id).colors[0],
    bundle: look.name,
  }));
  const one = totals(lines).discount;
  assert.equal(totals([...lines, { ...lines[0], size: "L" }]).discount, one);
  assert.equal(
    totals([...lines, { ...lines[0], bundle: "unknown" }]).discount,
    one,
  );
});
