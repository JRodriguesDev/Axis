'use client';

import { useState, useActionState } from 'react';
import { AlertCircle, ArrowDownRight, ArrowUpRight, CreditCard, Plus } from 'lucide-react';
import { CATEGORY_OPTIONS } from '../constants';
import SpecularButton from '@/components/SpecularButton';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import type { PaymentMethod, TransactionType } from '@/types/transactions';
import { PAYMENT_OPTIONS } from '../constants';
import { sanitizeDecimalInput } from '@/lib/helpers/form.helper';
import { createTransactionAction } from '../actions';
import { TransactionFormType } from '../types';
import { toast } from '@/components/ui/toast';

const initialState: TransactionFormType = {
  success: false,
};

export const TransactionDialog = () => {
  const [open, setOpen] = useState(false);
  const [type, setType] = useState<TransactionType>('INCOME');

  const [amount, setAmount] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('PIX');
  const [categories, setCategories] = useState('');
  const [isInstallment, setIsInstallment] = useState(false);
  const [installments, setInstallments] = useState('3');
  const installmentValue = (Number(amount.replace(',', '.')) / Number(installments)).toFixed(2);

  const resetForm = () => {
    setType('INCOME');
    setAmount('');
    setPaymentMethod('PIX');
    setCategories('');
    setIsInstallment(false);
    setInstallments('3');
  };

  const handleAction = async (
    _prevState: TransactionFormType,
    form: FormData
  ): Promise<TransactionFormType> => {
    const result = await createTransactionAction(_prevState, form);

    if (result.success) {
      toast.add({
        type: 'success',
        description: isIncome ? 'Entrada adicionada com sucesso!' : 'Saída adicionada com sucesso!',
      });
      resetForm();
      setOpen(false);
      return initialState;
    }

    return result;
  };

  const [state, formAction, pending] = useActionState(handleAction, initialState);

  const isIncome = type === 'INCOME';
  const showInstallmentOption = !isIncome && paymentMethod === 'CREDIT_CARD';

  return (
    <>
      <SpecularButton
        type="button"
        size="md"
        onClick={() => setOpen(true)}
        radius={8}
        tint="#ffffff"
        tintOpacity={0.07}
        textColor="#f5f5f5"
        lineColor="#ffffff"
        baseColor="#525252"
        intensity={1.5}
        idleIntensity={0.6}
        shineSize={24}
        shineFade={80}
        thickness={1.5}
        glow={1}
        followMouse
        proximity={200}
        className="inline-flex h-10 items-center justify-center gap-2 px-4 text-sm font-medium"
      >
        <Plus className="h-4 w-4" />
        Nova movimentação
      </SpecularButton>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent
          className={`border-zinc-800 bg-zinc-900 text-zinc-50 transition-colors duration-300 sm:max-w-md ${
            isIncome ? 'border-t-emerald-500/60' : 'border-t-rose-500/60'
          } border-t-2`}
        >
          <DialogHeader>
            <div className="flex items-center gap-2.5">
              <div
                className={`flex h-9 w-9 items-center justify-center rounded-lg border transition-colors duration-300 ${
                  isIncome
                    ? 'border-emerald-500/30 bg-emerald-500/15 text-emerald-400'
                    : 'border-rose-500/30 bg-rose-500/15 text-rose-400'
                }`}
              >
                {isIncome ? (
                  <ArrowUpRight className="h-5 w-5" />
                ) : (
                  <ArrowDownRight className="h-5 w-5" />
                )}
              </div>
              <div>
                <DialogTitle>{isIncome ? 'Nova entrada' : 'Nova saída'}</DialogTitle>
                <DialogDescription className="text-zinc-400">
                  Registre uma {isIncome ? 'entrada' : 'saída'} para atualizar o período.
                </DialogDescription>
              </div>
            </div>
          </DialogHeader>

          <form className="space-y-4" action={formAction}>
            {!state.success && state.error && (
              <div
                role="alert"
                className="flex items-start gap-2 rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-2.5 text-xs text-rose-300"
              >
                <AlertCircle className="h-4 w-4 shrink-0 text-rose-400" />
                <span>{state.error}</span>
              </div>
            )}
            {/* Tipo: Saída / Entrada */}
            <div className="grid grid-cols-2 gap-2 rounded-lg border border-zinc-800/80 bg-zinc-950/60 p-1">
              <Button
                type="button"
                variant="ghost"
                disabled={pending}
                onClick={() => setType('EXPENSE')}
                className={`transition-all duration-200 ${
                  !isIncome
                    ? 'bg-rose-500/15 text-rose-300 shadow-[inset_0_0_0_1px_rgba(244,63,94,0.4)] hover:bg-rose-500/20 hover:text-rose-200'
                    : 'text-zinc-400 hover:bg-zinc-900 hover:text-zinc-200'
                }`}
              >
                <ArrowDownRight className="mr-1.5 h-4 w-4" />
                Saída
              </Button>
              <Button
                type="button"
                variant="ghost"
                disabled={pending}
                onClick={() => {
                  setType('INCOME');
                  setIsInstallment(false);
                }}
                className={`transition-all duration-200 ${
                  isIncome
                    ? 'bg-emerald-500/15 text-emerald-300 shadow-[inset_0_0_0_1px_rgba(16,185,129,0.4)] hover:bg-emerald-500/20 hover:text-emerald-200'
                    : 'text-zinc-400 hover:bg-zinc-900 hover:text-zinc-200'
                }`}
              >
                <ArrowUpRight className="mr-1.5 h-4 w-4" />
                Entrada
              </Button>
              <input type="hidden" name="type" value={type} />
            </div>
            {!state.success && state.fields?.type && (
              <p className="text-xs text-rose-400">{state.fields.type}</p>
            )}

            <div className="space-y-1.5">
              <Label htmlFor="tx-title" className="text-xs text-zinc-400">
                Descrição
              </Label>
              <Input
                id="tx-title"
                name="title"
                disabled={pending}
                placeholder={isIncome ? 'Ex.: Salário, Freelance...' : 'Ex.: Mercado, Uber...'}
                className="border-zinc-800 bg-zinc-950 text-zinc-100 placeholder:text-zinc-500 focus-visible:ring-zinc-600"
              />
              {!state.success && state.fields?.title && (
                <p className="text-xs text-rose-400">{state.fields.title}</p>
              )}
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="tx-amount" className="text-xs text-zinc-400">
                  Valor {showInstallmentOption && isInstallment ? 'total (R$)' : '(R$)'}
                </Label>
                <Input
                  id="tx-amount"
                  name="amount"
                  disabled={pending}
                  inputMode="decimal"
                  onChange={(e) => setAmount(sanitizeDecimalInput(e.target.value))}
                  value={amount}
                  placeholder="0,00"
                  className="border-zinc-800 bg-zinc-950 text-zinc-100 placeholder:text-zinc-500 focus-visible:ring-zinc-600"
                />
                {!state.success && state.fields?.amount && (
                  <p className="text-xs text-rose-400">{state.fields?.amount}</p>
                )}
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="tx-date" className="text-xs text-zinc-400">
                  Data
                </Label>
                <Input
                  id="tx-date"
                  name="date"
                  type="date"
                  disabled={pending}
                  defaultValue={new Date().toISOString().split('T')[0]}
                  className="border-zinc-800 bg-zinc-950 text-zinc-100 focus-visible:ring-zinc-600"
                />
                {!state.success && state.fields?.date && (
                  <p className="text-xs text-rose-400">{state.fields?.date}</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="tx-category" className="text-xs text-zinc-400">
                  Categoria
                </Label>
                <Select
                  name="category"
                  onValueChange={(value) => setCategories(value as string)}
                  disabled={pending}
                  items={CATEGORY_OPTIONS}
                  value={categories}
                >
                  <SelectTrigger
                    id="tx-category"
                    className="w-full border-zinc-800 bg-zinc-950 text-zinc-100 focus:ring-zinc-600"
                  >
                    <SelectValue placeholder="Selecione" />
                  </SelectTrigger>
                  <SelectContent className="border-zinc-800 bg-zinc-900 text-zinc-100">
                    {CATEGORY_OPTIONS.map((cat) => (
                      <SelectItem
                        key={cat.value}
                        value={cat.value}
                        className="focus:bg-zinc-800 focus:text-zinc-50"
                      >
                        {cat.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {!state.success && state.fields?.category && (
                  <p className="text-xs text-rose-400">{state.fields.category}</p>
                )}
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="tx-payment" className="text-xs text-zinc-400">
                  Pagamento
                </Label>
                <Select
                  name="paymentMethod"
                  disabled={pending}
                  items={PAYMENT_OPTIONS}
                  onValueChange={(value) => {
                    const method = value as PaymentMethod;
                    setPaymentMethod(value as PaymentMethod);
                    if (method !== 'CREDIT_CARD') setIsInstallment(false);
                  }}
                  value={paymentMethod}
                >
                  <SelectTrigger
                    id="tx-payment"
                    className="w-full border-zinc-800 bg-zinc-950 text-zinc-100 focus:ring-zinc-600"
                  >
                    <SelectValue placeholder="Selecione" />
                  </SelectTrigger>
                  <SelectContent className="border-zinc-800 bg-zinc-900 text-zinc-100">
                    {PAYMENT_OPTIONS.map((opt) => (
                      <SelectItem
                        key={opt.value}
                        value={opt.value}
                        className="focus:bg-zinc-800 focus:text-zinc-50"
                      >
                        {opt.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {!state.success && state.fields?.paymentMethod && (
                  <p className="text-xs text-rose-400">{state.fields?.paymentMethod}</p>
                )}
              </div>
            </div>

            {showInstallmentOption && (
              <div className="space-y-3 rounded-lg border border-rose-500/20 bg-rose-500/5 p-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs text-zinc-200">
                    <CreditCard className="h-3.5 w-3.5 text-rose-400" />
                    Compra parcelada?
                  </div>
                  <Button
                    type="button"
                    size="sm"
                    disabled={pending}
                    variant="outline"
                    onClick={() => setIsInstallment((prev) => !prev)}
                    className={
                      isInstallment
                        ? 'h-7 border-rose-500/50 bg-rose-500/20 px-3 text-xs text-rose-200 hover:bg-rose-500/30'
                        : 'h-7 border-zinc-800 bg-zinc-950 px-3 text-xs text-zinc-400 hover:text-zinc-200'
                    }
                  >
                    {isInstallment ? 'Sim' : 'Não'}
                  </Button>
                </div>

                {isInstallment && (
                  <div className="space-y-1.5">
                    <Label htmlFor="tx-installments" className="text-xs text-zinc-400">
                      Número de parcelas
                    </Label>
                    <Input
                      id="tx-installments"
                      name="installments"
                      type="number"
                      disabled={pending}
                      min={2}
                      max={64}
                      value={installments}
                      onChange={(e) => setInstallments(e.target.value)}
                      className="border-zinc-800 bg-zinc-950 text-zinc-100 focus-visible:ring-rose-500/40"
                    />
                    {!state.success && state.fields?.installments && (
                      <p className="text-xs text-rose-400">{state.fields?.installments}</p>
                    )}
                    {isInstallment && (
                      <p className="text-xs text-zinc-400">
                        Serão lançadas{' '}
                        <span className="font-medium text-rose-300">{installments}x</span> de{' '}
                        <span className="font-medium text-zinc-100">R$ {installmentValue}</span>
                      </p>
                    )}
                  </div>
                )}
              </div>
            )}

            <DialogFooter className="pt-2">
              <Button
                type="button"
                variant="outline"
                disabled={pending}
                onClick={() => setOpen(false)}
                className="h-9 border-zinc-800 bg-transparent px-4 text-zinc-300 hover:bg-zinc-800 hover:text-zinc-100"
              >
                Cancelar
              </Button>

              <SpecularButton
                type="submit"
                size="sm"
                disabled={pending}
                radius={8}
                tint={isIncome ? '#10b981' : '#f43f5e'}
                tintOpacity={0.18}
                textColor={isIncome ? '#a7f3d0' : '#fecdd3'}
                lineColor={isIncome ? '#34d399' : '#fb7185'}
                baseColor={isIncome ? '#065f46' : '#9f1239'}
                intensity={1.5}
                idleIntensity={0.6}
                shineSize={24}
                shineFade={80}
                thickness={1.5}
                glow={1}
                followMouse
                proximity={200}
                className="inline-flex h-9 items-center justify-center gap-2 px-4 py-0 text-sm leading-none font-semibold disabled:cursor-not-allowed disabled:opacity-50"
              >
                {pending ? 'Salvando...' : isIncome ? 'Adicionar entrada' : 'Adicionar saída'}
              </SpecularButton>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
};
