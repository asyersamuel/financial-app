"use server";

import { createClient } from "@/lib/supabase/server";

export async function getBalanceSummar() {
  const supabase = await createClient();

  const { data } = await supabase.from("transactions").select("amount, type");

  const { totalIncome, totalExpense } = (data || [])?.reduce(
    (acc, tx) => {
      if (tx.type === "income") acc.totalIncome += Number(tx.amount);
      else if (tx.type === "expense") acc.totalExpense += Number(tx.amount);
      return acc;
    },
    {
      totalIncome: 0,
      totalExpense: 0,
    },
  );

  const savings = totalIncome - totalExpense;

  return {
    totalIncome,
    totalExpense,
    savings,
  };
}
