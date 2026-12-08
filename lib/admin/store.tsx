'use client';
import { createContext, useContext, useEffect, useState, useCallback, type ReactNode } from 'react';
import { generateSampleData } from '@/lib/admin/sample-data';
import type { Order, Expense } from '@/lib/admin/types';

interface AdminData {
  orders: Order[];
  expenses: Expense[];
  loading: boolean;
  addOrder: (o: Omit<Order, 'id' | 'orderNumber'>) => Order;
  addOrders: (o: Omit<Order, 'id' | 'orderNumber'>[]) => number;
  updateOrder: (id: string, patch: Partial<Order>) => void;
  deleteOrder: (id: string) => void;
  addExpense: (e: Omit<Expense, 'id'>) => void;
  deleteExpense: (id: string) => void;
  refresh: () => void;
}

const Ctx = createContext<AdminData | null>(null);

export function AdminDataProvider({ children, hasDb }: { children: ReactNode; hasDb?: boolean }) {
  const [orders, setOrders] = useState<Order[]>([]);
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchData = useCallback(async () => {
    if (!hasDb) {
      const sample = generateSampleData();
      setOrders(sample.orders);
      setExpenses(sample.expenses);
      setLoading(false);
      return;
    }

    setLoading(true);
    try {
      const [ordersRes, expensesRes] = await Promise.all([
        fetch('/api/orders?limit=500'),
        fetch('/api/expenses'),
      ]);

      if (ordersRes.ok) {
        const data = await ordersRes.json();
        setOrders(data.orders ?? []);
      }
      if (expensesRes.ok) {
        const data = await expensesRes.json();
        setExpenses(data.expenses ?? []);
      }
    } catch {
      const sample = generateSampleData();
      setOrders(sample.orders);
      setExpenses(sample.expenses);
    }
    setLoading(false);
  }, [hasDb]);

  useEffect(() => { fetchData(); }, [fetchData]);

  const nextNumber = useCallback((list: Order[]) => {
    const max = list.reduce((m, o) => Math.max(m, Number(o.orderNumber.replace(/\D/g, '')) || 0), 1000);
    return max + 1;
  }, []);

  const addOrder = useCallback((o: Omit<Order, 'id' | 'orderNumber'>) => {
    const n = nextNumber(orders);
    const created = { ...o, id: `ord_${n}`, orderNumber: `BLM-${n}` };

    if (hasDb) {
      fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...o,
          dueAt: o.dueAt,
          items: o.items ?? [],
        }),
      }).then(res => {
        if (res.ok) return res.json().then(data => {
          const dbOrder = data.order;
          const mapped: Order = {
            id: dbOrder.id,
            orderNumber: `BLM-${dbOrder.number}`,
            createdAt: dbOrder.createdAt,
            dueAt: dbOrder.dueAt,
            customerName: dbOrder.customerName,
            customerPhone: dbOrder.customerPhone,
            channel: dbOrder.channel,
            fulfilment: dbOrder.fulfilment,
            deliveryAddress: dbOrder.deliveryAddress,
            items: o.items ?? [],
            subtotal: dbOrder.subtotal,
            deliveryFee: dbOrder.deliveryFee,
            discount: dbOrder.discount,
            total: dbOrder.total,
            amountPaid: dbOrder.amountPaid,
            paymentMethod: dbOrder.paymentMethod,
            status: dbOrder.status,
            note: dbOrder.note,
          };
          setOrders(prev => [mapped, ...prev.filter(x => x.id !== created.id)]
            .sort((a, b) => b.createdAt.localeCompare(a.createdAt)));
        });
      }).catch(() => {});
    }

    setOrders(prev => [created, ...prev].sort((a, b) => b.createdAt.localeCompare(a.createdAt)));
    return created;
  }, [orders, nextNumber, hasDb]);

  const addOrders = useCallback((input: Omit<Order, 'id' | 'orderNumber'>[]) => {
    setOrders(prev => {
      let n = nextNumber(prev);
      const created = input.map(o => ({ ...o, id: `ord_${n}`, orderNumber: `BLM-${n++}` }));
      return [...created, ...prev].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    });
    if (hasDb) {
      for (const o of input) {
        fetch('/api/orders', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...o, items: o.items ?? [] }),
        }).catch(() => {});
      }
    }
    return input.length;
  }, [nextNumber, hasDb]);

  const updateOrder = useCallback((id: string, patch: Partial<Order>) => {
    setOrders(prev => prev.map(o => (o.id === id ? { ...o, ...patch } : o)));
    if (hasDb) {
      fetch(`/api/orders/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(patch),
      }).catch(() => {});
    }
  }, [hasDb]);

  const deleteOrder = useCallback((id: string) => {
    setOrders(prev => prev.filter(o => o.id !== id));
    if (hasDb) {
      fetch(`/api/orders/${id}`, { method: 'DELETE' }).catch(() => {});
    }
  }, [hasDb]);

  const addExpense = useCallback((e: Omit<Expense, 'id'>) => {
    const temp = { ...e, id: `exp_${Date.now()}` };
    setExpenses(prev => [temp, ...prev].sort((a, b) => b.date.localeCompare(a.date)));
    if (hasDb) {
      fetch('/api/expenses', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(e),
      }).then(res => {
        if (res.ok) return res.json().then(data => {
          setExpenses(prev => prev.map(x => x.id === temp.id ? { ...x, id: data.expense.id } : x));
        });
      }).catch(() => {});
    }
  }, [hasDb]);

  const deleteExpense = useCallback((id: string) => {
    setExpenses(prev => prev.filter(e => e.id !== id));
    if (hasDb) {
      fetch(`/api/expenses/${id}`, { method: 'DELETE' }).catch(() => {});
    }
  }, [hasDb]);

  return (
    <Ctx.Provider value={{ orders, expenses, loading, addOrder, addOrders, updateOrder, deleteOrder, addExpense, deleteExpense, refresh: fetchData }}>
      {children}
    </Ctx.Provider>
  );
}

export function useAdminData() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useAdminData must be used inside AdminDataProvider');
  return ctx;
}
