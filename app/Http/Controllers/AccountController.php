<?php

namespace App\Http\Controllers;

use App\Models\Account;
use Illuminate\Http\Request;
use Inertia\Inertia;

class AccountController extends Controller
{
    public function index(Request $request)
    {
        return Inertia::render('Accounts/Index', [
            'accounts' => $request->user()->accounts()->latest()->get(),
        ]);
    }

    public function create()
    {
        return Inertia::render('Accounts/Create');
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name'     => 'required|string|max:255',
            'type'     => 'required|in:cash,bank,e_wallet,credit_card',
            'balance'  => 'required|numeric',
            'currency' => 'nullable|string|max:3',
        ]);
        $request->user()->accounts()->create($validated);
        return redirect()->route('accounts.index')->with('success', 'Akun berhasil ditambahkan.');
    }

    public function edit(Account $account)
    {
        $this->authorize('update', $account);
        return Inertia::render('Accounts/Edit', ['account' => $account]);
    }

    public function update(Request $request, Account $account)
    {
        $this->authorize('update', $account);
        $validated = $request->validate([
            'name'    => 'required|string|max:255',
            'type'    => 'required|in:cash,bank,e_wallet,credit_card',
            'balance' => 'required|numeric',
        ]);
        $account->update($validated);
        return redirect()->route('accounts.index')->with('success', 'Akun berhasil diperbarui.');
    }

    public function destroy(Account $account)
    {
        $this->authorize('delete', $account);
        $account->delete();
        return redirect()->route('accounts.index')->with('success', 'Akun berhasil dihapus.');
    }
}