<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index(Request $request)
    {
        $user = $request->user();
        [$month, $year] = [now()->month, now()->year];

        $income = $user->transactions()->where('type', 'income')
            ->whereMonth('transaction_date', $month)->whereYear('transaction_date', $year)->sum('amount');

        $expense = $user->transactions()->where('type', 'expense')
            ->whereMonth('transaction_date', $month)->whereYear('transaction_date', $year)->sum('amount');

        $expenseByCategory = $user->transactions()->where('type', 'expense')
            ->whereMonth('transaction_date', $month)->whereYear('transaction_date', $year)
            ->with('category')->get()
            ->groupBy('category.name')
            ->map(fn ($items) => $items->sum('amount'));

        return Inertia::render('Dashboard', [
            'totalBalance' => $user->accounts->sum('balance'),
            'income' => $income,
            'expense' => $expense,
            'expenseByCategory' => $expenseByCategory,
            'recentTransactions' => $user->transactions()->with(['account', 'category'])->latest('transaction_date')->take(5)->get(),
        ]);
    }
}