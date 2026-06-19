<?php

namespace App\Http\Controllers;

use App\Models\Goal;
use Illuminate\Http\Request;
use Inertia\Inertia;

class GoalController extends Controller
{
    public function index(Request $request)
    {
        return Inertia::render('Goals/Index', [
            'goals' => $request->user()->goals()->latest()->get(),
        ]);
    }

    public function create()
    {
        return Inertia::render('Goals/Create');
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name'           => 'required|string|max:255',
            'target_amount'  => 'required|numeric|min:0',
            'current_amount' => 'nullable|numeric|min:0',
            'target_date'    => 'nullable|date',
        ]);
        $request->user()->goals()->create($validated);
        return redirect()->route('goals.index')->with('success', 'Target berhasil ditambahkan.');
    }

    public function edit(Goal $goal)
    {
        $this->authorize('update', $goal);
        return Inertia::render('Goals/Edit', ['goal' => $goal]);
    }

    public function update(Request $request, Goal $goal)
    {
        $this->authorize('update', $goal);
        $validated = $request->validate([
            'name'           => 'required|string|max:255',
            'target_amount'  => 'required|numeric|min:0',
            'current_amount' => 'nullable|numeric|min:0',
            'target_date'    => 'nullable|date',
        ]);
        $goal->update($validated);
        return redirect()->route('goals.index')->with('success', 'Target berhasil diperbarui.');
    }

    public function destroy(Goal $goal)
    {
        $this->authorize('delete', $goal);
        $goal->delete();
        return redirect()->route('goals.index')->with('success', 'Target berhasil dihapus.');
    }
}