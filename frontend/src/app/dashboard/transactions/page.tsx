import { TransactionDialog } from './_components/transaction-dialog';
import { OverviewTransaction } from './_components/overview-transaction';
import { TransactionFilters } from './_components/transaction-filters';
import { Transactions } from './_components/transactions';

const Page = () => {
  return (
    <div className="mx-auto max-w-5xl space-y-6 text-zinc-50">
      {/* Cabeçalho */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold tracking-tight text-zinc-50">Movimentações</h1>
          <p className="text-sm text-zinc-400">
            Acompanhe entradas, saídas e o saldo filtrado do período.
          </p>
        </div>

        {/* Troque este botão pelo seu <SpecularButton> */}
        <TransactionDialog />
      </div>

      {/* Mini-overview da página */}
      <OverviewTransaction />

      {/* Barra de Filtros + Alternância de Visualização */}
      <TransactionFilters />

      {/* Área de Exibição */}
      <Transactions />
    </div>
  );
};

export default Page;
