// Stands in for the server so the real app can be tried with no backend.
// Reads answer from a snapshot of the sample data; changes live in memory and vanish on reload.
(() => {
  const data = window.__SNAPSHOT__;
  const me = data["/auth/me"];
  let signedIn = true;
  let next = 1;
  const real = window.fetch.bind(window);
  const copy = (value) => JSON.parse(JSON.stringify(value));
  const reply = (body, status = 200) => Promise.resolve(new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json" } }));
  const refuse = (message, status = 403) => reply({ error: { message } }, status);

  window.fetch = (input, options = {}) => {
    const url = new URL(typeof input === "string" ? input : input.url, location.href);
    // The app asks for its data files at the site root; here they sit beside this page.
    if (url.pathname === "/trade-data.json" || url.pathname === "/research.json") return real(url.pathname.slice(1), options);
    if (!url.pathname.startsWith("/api/")) return real(input, options);
    const path = url.pathname.slice(4);
    const method = (options.method || "GET").toUpperCase();
    const body = options.body ? JSON.parse(options.body) : {};
    const plans = data["/trades"].trades;

    if (method === "GET") {
      if (path === "/auth/me" && !signedIn) return reply({ user: null, company: null });
      const plan = plans.find((p) => path === `/trades/${p.id}`);
      if (plan) return reply({ trade: copy(plan) });
      return data[path] ? reply(copy(data[path])) : refuse("That is not part of this demo.", 404);
    }
    if (path === "/auth/logout") return (signedIn = false), reply({});
    if (path === "/auth/login") return (signedIn = true), reply(copy(me));
    if (method === "POST" && path === "/trades") {
      const buying = me.company.tradeRole === "BUYER";
      const own = me.company.country;
      const trade = {
        id: `TP-DEMO-${next++}`, side: buying ? "BUY" : "SELL", pid: body.productId, qty: body.quantity,
        origin: buying ? body.origin ?? null : own, destination: buying ? own : body.destination ?? null,
        step: 0, choices: {}, status: "DRAFT", launched: null, created: new Date().toISOString(), updated: new Date().toISOString(),
      };
      plans.unshift(trade);
      return reply({ trade: copy(trade) }, 201);
    }
    const match = path.match(/^\/trades\/([^/]+)(\/launch)?$/);
    const trade = match && plans.find((p) => p.id === match[1]);
    if (trade && method === "PATCH") {
      const { choices, clear, productId, quantity, ...rest } = body;
      Object.assign(trade, rest);
      if (productId) trade.pid = productId;
      if (quantity) trade.qty = quantity;
      Object.assign(trade.choices, choices);
      for (const key of clear ?? []) delete trade.choices[key];
      return reply({ trade: copy(trade) });
    }
    if (trade && match[2]) {
      Object.assign(trade, { status: "LAUNCHED", launched: { kind: body.kind, ref: body.ref, at: new Date().toISOString() } });
      return reply({ trade: copy(trade) });
    }
    if (method === "DELETE" && trade) return plans.splice(plans.indexOf(trade), 1), reply({});
    if (path === "/inquiries") return reply({}, 201);
    return refuse("This is a demo with sample data, so that change is not saved.");
  };
})();
