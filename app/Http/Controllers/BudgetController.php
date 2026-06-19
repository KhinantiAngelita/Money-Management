<?php

namespace App\Http\Controllers;

use App\Models\Budget;
use App\Models\Category;
use Illuminate\Http\Request;
use Inertia\Inertia;

class BudgetController extends Controller
{
    public function index(Request $request)
    {
        $month = $request->query('month', now()->month);
        $year  = $request->query('year', now()->year);
        $user  = $request->user();

        $budgets = $user->budgets()
            ->with('category')
            ->where('month', $month)
            ->where('year', $year)
            ->get()
            ->map(function ($budget) use ($user, $month, $year) {
                $spent = $user->transactions()
                    ->where('category_id', $budget->category_id)
                    ->where('type', 'expense')
                    ->whereMonth('transaction_date', $month)
                    ->whereYear('transaction_date', $year)
                    ->sum('amount');

                $budget->spent      = $spent;
                $budget->remaining  = $budget->amount - $spent;
                $budget->percentage = $budget->amount > 0
                    ? min(100, round(($spent / $budget->amount) * 100))
                    : 0;

                return $budget;
            });

        $categories = $user->categories()->where('type', 'expense')->get();

        return Inertia::render('Budgets/Index', [
            'budgets'    => $budgets,
            'categories' => $categories,
            'month'      => (int) $month,
            'year'       => (int) $year,
        ]);
    }

    public function create(Request $request)
    {
        $categories = $request->user()->categories()->where('type', 'expense')->get();

        return Inertia::render('Budgets/Create', [
            'categories' => $categories,
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'category_id' => 'required|exists:categories,id',
            'amount'      => 'required|numeric|min:0',
            'month'       => 'required|integer|between:1,12',
            'year'        => 'required|integer|min:2000',
        ]);

        $request->user()->budgets()->updateOrCreate(
            [
                'category_id' => $validated['category_id'],
                'month'       => $validated['month'],
                'year'        => $validated['year'],
            ],
            ['amount' => $validated['amount']]
        );

        return redirect()->route('budgets.index')->with('success', 'Anggaran berhasil disimpan.');
    }

    public function edit(Budget $budget)
    {
        $this->authorize('update', $budget);

        $categories = auth()->user()->categories()->where('type', 'expense')->get();

        return Inertia::render('Budgets/Edit', [
            'budget'     => $budget->load('category'),
            'categories' => $categories,
        ]);
    }

    public function update(Request $request, Budget $budget)
    {
        $this->authorize('update', $budget);

        $validated = $request->validate([
            'amount' => 'required|numeric|min:0',
        ]);

        $budget->update($validated);

        return redirect()->route('budgets.index')->with('success', 'Anggaran berhasil diperbarui.');
    }

    public function destroy(Budget $budget)
    {
        $this->authorize('delete', $budget);
        $budget->delete();

        return redirect()->route('budgets.index')->with('success', 'Anggaran berhasil dihapus.');
    }
}