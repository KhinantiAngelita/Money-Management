<?php

namespace App\Http\Controllers;

use App\Models\Transaction;
use Illuminate\Http\Request;
use Inertia\Inertia;

class TransactionController extends Controller
{
    public function index(Request $request)
    {
        $transactions = $request->user()->transactions()
            ->with(['account', 'category'])
            ->when($request->account_id, fn($q, $id) => $q->where('account_id', $id))
            ->latest('transaction_date')
            ->paginate(20)
            ->withQueryString();

        return Inertia::render('Transactions/Index', [
            'transactions' => $transactions,
        ]);
    }

    public function create(Request $request)
    {
        return Inertia::render('Transactions/Create', [
            'accounts'   => $request->user()->accounts()->get(),
            'categories' => $request->user()->categories()->get(),
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'type'             => 'required|in:income,expense,transfer',
            'account_id'       => 'required|exists:accounts,id',
            'category_id'      => 'nullable|exists:categories,id',
            'amount'           => 'required|numeric|min:0',
            'description'      => 'nullable|string|max:500',
            'transaction_date' => 'required|date',
        ]);
        $request->user()->transactions()->create($validated);
        return redirect()->route('transactions.index')->with('success', 'Transaksi berhasil disimpan.');
    }

    public function edit(Transaction $transaction)
    {
        $this->authorize('update', $transaction);
        return Inertia::render('Transactions/Edit', [
            'transaction' => $transaction,
            'accounts'    => auth()->user()->accounts()->get(),
            'categories'  => auth()->user()->categories()->get(),
        ]);
    }

    public function update(Request $request, Transaction $transaction)
    {
        $this->authorize('update', $transaction);
        $validated = $request->validate([
            'type'             => 'required|in:income,expense,transfer',
            'account_id'       => 'required|exists:accounts,id',
            'category_id'      => 'nullable|exists:categories,id',
            'amount'           => 'required|numeric|min:0',
            'description'      => 'nullable|string|max:500',
            'transaction_date' => 'required|date',
        ]);
        $transaction->update($validated);
        return redirect()->route('transactions.index')->with('success', 'Transaksi berhasil diperbarui.');
    }

    public function destroy(Transaction $transaction)
    {
        $this->authorize('delete', $transaction);
        $transaction->delete();
        return redirect()->route('transactions.index')->with('success', 'Transaksi berhasil dihapus.');
    }
}