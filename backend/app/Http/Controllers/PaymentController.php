<?php

namespace App\Http\Controllers;

use App\Models\Payment;
use Illuminate\Http\Request;

class PaymentController extends Controller
{
    public function index(Request $request)
    {
        if ($request->user()->role === 'customer') {
            return response()->json(Payment::with('membership')->where('user_id', $request->user()->id)->get());
        }
        return response()->json(Payment::with(['user', 'membership'])->orderBy('created_at', 'desc')->get());
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'plan_id' => 'required|exists:membership_plans,id',
            'amount' => 'required|numeric',
            'payment_method' => 'required|in:cash,gcash,maya,credit_card',
            'payment_proof' => 'nullable|image|max:2048',
            'transaction_id' => 'nullable|string'
        ]);

        $user = $request->user();

        // Create or get membership
        $plan = \App\Models\MembershipPlan::find($request->plan_id);
        $membership = \App\Models\Membership::create([
            'user_id' => $user->id,
            'plan_id' => $plan->id,
            'start_date' => now(),
            'end_date' => now()->addDays($plan->duration_days),
            'status' => 'active' // Set to active because 'pending' is not in the database enum yet
        ]);

        $proofPath = null;
        if ($request->hasFile('payment_proof')) {
            $proofPath = $request->file('payment_proof')->store('proofs', 'public');
        }

        $payment = Payment::create([
            'user_id' => $user->id,
            'membership_id' => $membership->id,
            'amount' => $request->amount,
            'payment_method' => $request->payment_method,
            'transaction_id' => $request->transaction_id,
            'payment_proof' => $proofPath,
            'status' => 'pending'
        ]);

        return response()->json($payment, 201);
    }

    public function updateStatus(Request $request, Payment $payment)
    {
        $payment->update($request->only('status'));
        return response()->json($payment);
    }
}
