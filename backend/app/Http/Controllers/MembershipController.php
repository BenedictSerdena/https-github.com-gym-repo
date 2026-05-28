<?php

namespace App\Http\Controllers;

use App\Models\Membership;
use Illuminate\Http\Request;

class MembershipController extends Controller
{
    public function index(Request $request)
    {
        if ($request->user()->role === 'customer') {
            return response()->json(Membership::with('plan')->where('user_id', $request->user()->id)->get());
        }
        return response()->json(Membership::with(['user', 'plan'])->get());
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'user_id' => 'required|exists:users,id',
            'plan_id' => 'required|exists:membership_plans,id',
            'start_date' => 'required|date',
            'end_date' => 'required|date|after:start_date',
        ]);

        $validated['status'] = 'active';

        $membership = Membership::create($validated);
        return response()->json($membership, 201);
    }

    public function show(Membership $membership)
    {
        return response()->json($membership->load(['user', 'plan', 'payments']));
    }

    public function update(Request $request, Membership $membership)
    {
        $membership->update($request->only('status'));
        return response()->json($membership);
    }

    public function cancel(Membership $membership)
    {
        $membership->update(['status' => 'cancelled']);
        return response()->json(['message' => 'Membership cancelled successfully']);
    }
}
