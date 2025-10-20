import React, { useState, useMemo } from 'react';
import { Download } from 'lucide-react';
import { ReportMetrics } from '@/components/finance/reports/ReportMetrics';
import { ReportTable } from '@/components/finance/reports/ReportTable';
import { ReportSummary } from '@/components/finance/reports/ReportSummary';
import { ReportFilters } from '@/components/finance/reports/ReportFilters';
import { useFinanceStore } from '@/stores/useFinanceStore';
import { Button } from '@/components/ui/Button';
import { useToast } from '@/shared/hooks/useToast';
import { downloadCsv } from '@/shared/utils/csv';

export function ReportsPage() {
  // Estado para filtros
  const [startDate, setStartDate] = useState(
    new Date(new Date().setMonth(new Date().getMonth() - 1)).toISOString().split('T')[0]
  );
  const [endDate, setEndDate] = useState(new Date().toISOString().split('T')[0]);
  const [reportType, setReportType] = useState<'all' | 'income' | 'expenses'>('all');
  
  const { payments, recurringExpenses, oneTimeExpenses, otherIncomes } = useFinanceStore();
  const toast = useToast();

  // Calcular métricas
  const metrics = useMemo(() => {
    const currentPeriodPayments = payments.filter(p => 
      p.createdAt >= startDate && p.createdAt <= endDate
    );
    const currentPeriodExpenses = [...recurringExpenses, ...oneTimeExpenses].filter(e =>
      'paidDate' in e ? e.paidDate >= startDate && e.paidDate <= endDate :
      e.lastPaidDate >= startDate && e.lastPaidDate <= endDate
    );

    // Calcular totales del período actual
    const totalRevenue = currentPeriodPayments.reduce((sum, p) => sum + p.amount, 0) +
      otherIncomes.filter(i => i.date >= startDate && i.date <= endDate)
        .reduce((sum, i) => sum + i.amount, 0);

    const totalExpenses = currentPeriodExpenses.reduce((sum, e) => sum + e.amount, 0);

    // Calcular totales del período anterior
    const previousStartDate = new Date(startDate);
    previousStartDate.setMonth(previousStartDate.getMonth() - 1);
    const previousEndDate = new Date(endDate);
    previousEndDate.setMonth(previousEndDate.getMonth() - 1);

    const previousPeriodPayments = payments.filter(p =>
      p.createdAt >= previousStartDate.toISOString() && 
      p.createdAt <= previousEndDate.toISOString()
    );
    const previousPeriodExpenses = [...recurringExpenses, ...oneTimeExpenses].filter(e =>
      'paidDate' in e ? 
        e.paidDate >= previousStartDate.toISOString() && 
        e.paidDate <= previousEndDate.toISOString() :
        e.lastPaidDate >= previousStartDate.toISOString() && 
        e.lastPaidDate <= previousEndDate.toISOString()
    );

    const previousRevenue = previousPeriodPayments.reduce((sum, p) => sum + p.amount, 0) +
      otherIncomes.filter(i => 
        i.date >= previousStartDate.toISOString() && 
        i.date <= previousEndDate.toISOString()
      ).reduce((sum, i) => sum + i.amount, 0);

    const previousExpenses = previousPeriodExpenses.reduce((sum, e) => sum + e.amount, 0);

    // Calcular cambios porcentuales
    const revenueChange = previousRevenue === 0 ? 100 :
      ((totalRevenue - previousRevenue) / previousRevenue) * 100;
    const expenseChange = previousExpenses === 0 ? 100 :
      ((totalExpenses - previousExpenses) / previousExpenses) * 100;
    const netIncomeChange = (previousRevenue - previousExpenses) === 0 ? 100 :
      (((totalRevenue - totalExpenses) - (previousRevenue - previousExpenses)) / 
       (previousRevenue - previousExpenses)) * 100;

    // Calcular tasa de pago
    const totalDue = currentPeriodPayments.length;
    const paidOnTime = currentPeriodPayments.filter(p => p.status === 'paid').length;
    const paymentRate = totalDue === 0 ? 0 : (paidOnTime / totalDue) * 100;

    const previousTotalDue = previousPeriodPayments.length;
    const previousPaidOnTime = previousPeriodPayments.filter(p => p.status === 'paid').length;
    const previousPaymentRate = previousTotalDue === 0 ? 0 : 
      (previousPaidOnTime / previousTotalDue) * 100;
    const paymentRateChange = previousPaymentRate === 0 ? 100 :
      ((paymentRate - previousPaymentRate) / previousPaymentRate) * 100;

    return {
      totalRevenue,
      revenueChange,
      totalExpenses,
      expenseChange,
      netIncome: totalRevenue - totalExpenses,
      netIncomeChange,
      paymentRate,
      paymentRateChange,
    };
  }, [payments, recurringExpenses, oneTimeExpenses, otherIncomes, startDate, endDate]);

  // Calcular resumen
  const summary = useMemo(() => {
    const filteredPayments = payments.filter(p => 
      p.createdAt >= startDate && p.createdAt <= endDate
    );
    const filteredOtherIncomes = otherIncomes.filter(i =>
      i.date >= startDate && i.date <= endDate
    );
    const filteredRecurringExpenses = recurringExpenses.filter(e =>
      e.lastPaidDate >= startDate && e.lastPaidDate <= endDate
    );
    const filteredOneTimeExpenses = oneTimeExpenses.filter(e =>
      e.paidDate >= startDate && e.paidDate <= endDate
    );

    return {
      income: {
        payments: filteredPayments.reduce((sum, p) => sum + p.amount, 0),
        otherIncome: filteredOtherIncomes.reduce((sum, i) => sum + i.amount, 0),
        total: filteredPayments.reduce((sum, p) => sum + p.amount, 0) +
               filteredOtherIncomes.reduce((sum, i) => sum + i.amount, 0),
      },
      expenses: {
        recurring: filteredRecurringExpenses.reduce((sum, e) => sum + e.amount, 0),
        oneTime: filteredOneTimeExpenses.reduce((sum, e) => sum + e.amount, 0),
        total: filteredRecurringExpenses.reduce((sum, e) => sum + e.amount, 0) +
               filteredOneTimeExpenses.reduce((sum, e) => sum + e.amount, 0),
      },
      netIncome: filteredPayments.reduce((sum, p) => sum + p.amount, 0) +
                 filteredOtherIncomes.reduce((sum, i) => sum + i.amount, 0) -
                 (filteredRecurringExpenses.reduce((sum, e) => sum + e.amount, 0) +
                  filteredOneTimeExpenses.reduce((sum, e) => sum + e.amount, 0)),
      paymentStats: {
        onTime: filteredPayments.filter(p => p.status === 'paid').length,
        late: filteredPayments.filter(p => p.status === 'overdue').length,
        pending: filteredPayments.filter(p => p.status === 'pending').length,
        total: filteredPayments.length,
      },
    };
  }, [payments, otherIncomes, recurringExpenses, oneTimeExpenses, startDate, endDate]);

  // Preparar datos para la tabla
  const transactions = useMemo(() => {
    const allTransactions = [];

    // Agregar pagos
    if (reportType === 'all' || reportType === 'income') {
      payments.forEach(payment => {
        if (payment.createdAt >= startDate && payment.createdAt <= endDate) {
          allTransactions.push({
            id: payment.id,
            date: payment.createdAt,
            type: 'payment',
            category: payment.paymentMethod || 'No especificado',
            description: `Pago de curso - ${payment.studentId}`,
            amount: payment.amount,
            status: payment.status,
          });
        }
      });

      // Agregar otros ingresos
      otherIncomes.forEach(income => {
        if (income.date >= startDate && income.date <= endDate) {
          allTransactions.push({
            id: income.id,
            date: income.date,
            type: 'other_income',
            category: income.category,
            description: income.description,
            amount: income.amount,
            status: income.status,
          });
        }
      });
    }

    // Agregar gastos
    if (reportType === 'all' || reportType === 'expenses') {
      recurringExpenses.forEach(expense => {
        if (expense.lastPaidDate >= startDate && expense.lastPaidDate <= endDate) {
          allTransactions.push({
            id: expense.id,
            date: expense.lastPaidDate,
            type: 'expense',
            category: expense.category,
            description: expense.description,
            amount: -expense.amount,
            status: 'paid',
          });
        }
      });

      oneTimeExpenses.forEach(expense => {
        if (expense.paidDate >= startDate && expense.paidDate <= endDate) {
          allTransactions.push({
            id: expense.id,
            date: expense.paidDate,
            type: 'expense',
            category: expense.category,
            description: expense.description,
            amount: -expense.amount,
            status: 'paid',
          });
        }
      });
    }

    return allTransactions.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [payments, otherIncomes, recurringExpenses, oneTimeExpenses, startDate, endDate, reportType]);

  const handleExport = () => {
    try {
      const headers = ['Fecha', 'Tipo', 'Categoría', 'Descripción', 'Monto', 'Estado'];
      const data = transactions.map(t => [
        t.date.split('T')[0],
        t.type === 'payment' ? 'Pago' :
        t.type === 'expense' ? 'Gasto' : 'Otro Ingreso',
        t.category,
        t.description,
        Math.abs(t.amount),
        t.status
      ]);

      downloadCsv([headers, ...data], 'reporte_financiero');
      
      toast.success({
        title: 'Reporte exportado',
        message: 'El reporte se ha descargado correctamente'
      });
    } catch (error) {
      toast.error({
        title: 'Error',
        message: 'No se pudo exportar el reporte'
      });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-navy">Reportes Financieros</h1>
        <Button
          onClick={handleExport}
          icon={Download}
        >
          Exportar Reporte
        </Button>
      </div>

      <div className="bg-white shadow-sm rounded-lg">
        <div className="p-6">
          <ReportFilters
            startDate={startDate}
            endDate={endDate}
            reportType={reportType}
            onStartDateChange={setStartDate}
            onEndDateChange={setEndDate}
            onReportTypeChange={setReportType}
          />

          <div className="mt-6 space-y-6">
            <ReportMetrics metrics={metrics} />
            <ReportSummary summary={summary} />
            <ReportTable transactions={transactions} />
          </div>
        </div>
      </div>
    </div>
  );
}