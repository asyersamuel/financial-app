import { Metadata } from "next";
import Transaction from "./_components/transaction";

export const metadata: Metadata = {
  title: "Fina - Transaction",
  description: "View and manage your financial transaction",
};

export default function TransactionPage() {
  return (
    <div className="space-y-4 p-2">
      <section id="header">
        <h1 className="text-4xl font-bold text-primary">Transaction</h1>
        <p className="text-muted-foreground">
          View and manage your financial transaction
        </p>
      </section>
      <section id="content">
        <Transaction />
      </section>
    </div>
  );
}
