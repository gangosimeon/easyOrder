import {
  environment
} from "./chunk-VD5ELKUQ.js";
import {
  HttpClient,
  HttpParams
} from "./chunk-MUVCXURX.js";
import {
  Injectable,
  Subject,
  catchError,
  computed,
  debounceTime,
  distinctUntilChanged,
  inject,
  interval,
  of,
  setClassMetadata,
  signal,
  switchMap,
  tap,
  ɵɵdefineInjectable
} from "./chunk-XPLQ4PMQ.js";
import {
  __spreadValues
} from "./chunk-FMGVFGPW.js";

// src/app/core/utils/order-status.util.ts
var ORDER_STATUS_META = {
  pending: { label: "En attente", plural: "En attente", color: "#d97706", soft: "#fff7e6", icon: "hourglass_empty", actionLabel: "Confirmer", next: "confirmed" },
  confirmed: { label: "Confirm\xE9", plural: "Confirm\xE9es", color: "#2563eb", soft: "#eef4ff", icon: "check_circle", actionLabel: "", next: null },
  preparing: { label: "En pr\xE9pa.", plural: "En pr\xE9paration", color: "#7c3aed", soft: "#f4f0ff", icon: "inventory_2", actionLabel: "En livraison", next: "delivering" },
  delivering: { label: "En livraison", plural: "En livraison", color: "#0891b2", soft: "#e8f8fb", icon: "local_shipping", actionLabel: "Marquer livr\xE9", next: "delivered" },
  delivered: { label: "Livr\xE9", plural: "Livr\xE9es", color: "#059669", soft: "#e8f7f1", icon: "done_all", actionLabel: "Livrer", next: null },
  cancelled: { label: "Annul\xE9", plural: "Annul\xE9es", color: "#dc2626", soft: "#fdeeee", icon: "cancel", actionLabel: "Annuler", next: null }
};
var MERCHANT_STATUSES = ["pending", "confirmed", "delivered", "cancelled"];
function orderStatusMeta(status) {
  return ORDER_STATUS_META[status] ?? ORDER_STATUS_META.pending;
}
function orderId(order) {
  return order?._id || order?.id || "";
}
function orderReference(order) {
  const id = orderId(order);
  return id ? `#${id.slice(-6)}` : "";
}

// src/app/core/services/shop-orders.service.ts
function orderKey(order) {
  return order.id ?? order._id;
}
var ShopOrdersService = class _ShopOrdersService {
  // ── Initialization ───────────────────────────────────────────────────────
  constructor() {
    this.http = inject(HttpClient);
    this.loading = signal(
      false,
      ...ngDevMode ? [{ debugName: "loading" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.error = signal(
      null,
      ...ngDevMode ? [{ debugName: "error" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.orders = signal(
      [],
      ...ngDevMode ? [{ debugName: "orders" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.totalCount = signal(
      0,
      ...ngDevMode ? [{ debugName: "totalCount" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.currentPage = signal(
      1,
      ...ngDevMode ? [{ debugName: "currentPage" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.pageSize = 20;
    this.hasMore = computed(
      () => this.orders().length < this.totalCount(),
      ...ngDevMode ? [{ debugName: "hasMore" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.pollingInterval = 3e4;
    this.pageRequests = new Subject();
    this.searchInput = new Subject();
    this.searchQuery = signal(
      "",
      ...ngDevMode ? [{ debugName: "searchQuery" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.statusFilter = signal(
      "",
      ...ngDevMode ? [{ debugName: "statusFilter" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.filteredOrders = computed(
      () => {
        const status = this.statusFilter();
        return status ? this.orders().filter((order) => order.status === status) : this.orders();
      },
      ...ngDevMode ? [{ debugName: "filteredOrders" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.displayCount = computed(
      () => this.filteredOrders().length,
      ...ngDevMode ? [{ debugName: "displayCount" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.pageRequests.pipe(switchMap(({ page, reset }) => this.fetchPage(page).pipe(tap((res) => {
      const incoming = res.data || [];
      this.orders.update((existing) => reset ? incoming : this.appendUnique(existing, incoming));
      this.currentPage.set(res.pagination.page);
      this.totalCount.set(res.pagination.total);
      this.loading.set(false);
    }), catchError(() => {
      this.error.set("Erreur lors du chargement des commandes");
      this.loading.set(false);
      return of(null);
    })))).subscribe();
    this.searchInput.pipe(debounceTime(400), distinctUntilChanged()).subscribe((query) => {
      this.searchQuery.set(query);
      this.loadOrders(true);
    });
    const token = localStorage.getItem("bs_token");
    if (token) {
      this.loadOrders();
    } else {
      setTimeout(() => {
        if (localStorage.getItem("bs_token")) {
          this.loadOrders();
        }
      }, 100);
    }
    this.setupAutoRefresh();
  }
  // ── Load Orders ─────────────────────────────────────────────────────────
  /** Recharge depuis la page 1 (le paramètre est conservé pour les appels existants). */
  loadOrders(_reset = true) {
    this.error.set(null);
    this.loading.set(true);
    this.pageRequests.next({ page: 1, reset: true });
  }
  /** Bouton « Charger plus » : page suivante, ajoutée à la suite de la liste. */
  loadNext() {
    if (!this.hasMore() || this.loading())
      return;
    this.error.set(null);
    this.loading.set(true);
    this.pageRequests.next({ page: this.currentPage() + 1, reset: false });
  }
  reload() {
    this.loadOrders(true);
  }
  fetchPage(page) {
    let params = new HttpParams().set("page", page.toString()).set("limit", this.pageSize.toString());
    const search = this.searchQuery().trim();
    if (search)
      params = params.set("search", search);
    return this.http.get(`${environment.apiUrl}/orders`, { params });
  }
  /** Ajoute une page en ignorant les commandes déjà présentes (une nouvelle commande décale les pages). */
  appendUnique(existing, incoming) {
    const known = new Set(existing.map(orderKey));
    return [...existing, ...incoming.filter((o) => !known.has(orderKey(o)))];
  }
  // ── Filter Actions ─────────────────────────────────────────────────────
  /** Recherche côté serveur, déclenchée 400 ms après la dernière frappe. */
  onSearchChange(query) {
    this.searchInput.next(query.trim());
  }
  onStatusChange(status) {
    this.statusFilter.set(status);
  }
  clearFilters() {
    this.statusFilter.set("");
    this.searchInput.next("");
  }
  // ── Auto Refresh (Polling) ───────────────────────────────────────────────
  /**
   * Toutes les 30 s : récupère la première page et fusionne — nouvelles
   * commandes ajoutées en haut, commandes connues mises à jour — sans toucher
   * aux pages déjà chargées ni ramener le commerçant en haut de la liste.
   */
  setupAutoRefresh() {
    interval(this.pollingInterval).pipe(switchMap(() => {
      if (document.hidden || !localStorage.getItem("bs_token"))
        return of(null);
      return this.fetchPage(1).pipe(catchError(() => of(null)));
    })).subscribe((res) => {
      if (!res)
        return;
      const fresh = res.data || [];
      const freshById = new Map(fresh.map((o) => [orderKey(o), o]));
      this.orders.update((existing) => {
        const known = new Set(existing.map(orderKey));
        const added = fresh.filter((o) => !known.has(orderKey(o)));
        return [...added, ...existing.map((o) => freshById.get(orderKey(o)) ?? o)];
      });
      this.totalCount.set(res.pagination.total);
    });
  }
  manualRefresh() {
    this.reload();
  }
  // ── Update Status ─────────────────────────────────────────────────────
  updateOrderStatus(orderId2, status) {
    return this.http.patch(`${environment.apiUrl}/orders/${orderId2}`, { status }).pipe(tap((updatedOrder) => {
      this.orders.update((orders) => orders.map((o) => orderKey(o) === orderId2 ? __spreadValues(__spreadValues({}, o), updatedOrder) : o));
    }), catchError((err) => {
      this.error.set("Erreur lors de la mise \xE0 jour du statut");
      throw err;
    }));
  }
  // ── Quick Actions ───────────────────────────────────────────────────────
  buildWhatsAppUrl(order) {
    const orderId2 = order._id || order.id || "";
    const lines = order.items.map((i) => `\u2022 *${i.productName}* \xD7${i.quantity} \u2014 ${this.fmt(i.price * i.quantity)}`).join("\n");
    const msg = `\u{1F6D2} *Commande #${orderId2.slice(-6)}*
Client : ${order.customerName}
T\xE9l : ${order.customerPhone}
` + (order.deliveryMode === "delivery" ? `Livraison : ${order.deliveryAddress}
` : "") + (order.deliveryMode === "pickup" ? `Retrait en boutique
` : "") + `\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501
${lines}
\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501
\u{1F4B0} *Total : ${this.fmt(order.total)}*
Statut : ${this.getStatusLabel(order.status)}`;
    const cleanPhone = order.customerPhone?.replace(/[\s\-\+]/g, "") || "";
    return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(msg)}`;
  }
  buildCallUrl(phone) {
    return `tel:${phone.replace(/[\s\-\+]/g, "")}`;
  }
  // ── Helpers ────────────────────────────────────────────────────────────
  fmt(price) {
    return new Intl.NumberFormat("fr-FR").format(price) + " FCFA";
  }
  formatDate(dateStr) {
    const date = new Date(dateStr);
    const now = /* @__PURE__ */ new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 6e4);
    const diffHours = Math.floor(diffMs / 36e5);
    const diffDays = Math.floor(diffMs / 864e5);
    if (diffMins < 1)
      return "\xC0 l'instant";
    if (diffMins < 60)
      return `Il y a ${diffMins} min`;
    if (diffHours < 24)
      return `Il y a ${diffHours} h`;
    if (diffDays < 7)
      return `Il y a ${diffDays} j`;
    return date.toLocaleDateString("fr-FR", { day: "numeric", month: "short" });
  }
  getStatusColor(status) {
    return ORDER_STATUS_META[status]?.color ?? "#6b7280";
  }
  getStatusLabel(status) {
    return ORDER_STATUS_META[status]?.label ?? status;
  }
  static {
    this.\u0275fac = function ShopOrdersService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ShopOrdersService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _ShopOrdersService, factory: _ShopOrdersService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ShopOrdersService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], () => [], null);
})();

export {
  ORDER_STATUS_META,
  MERCHANT_STATUSES,
  orderStatusMeta,
  orderId,
  orderReference,
  ShopOrdersService
};
//# debugId=bf40bbaf-f465-5c74-9a59-8079609a7465
//# sourceMappingURL=chunk-RSWWVAPJ.js.map
