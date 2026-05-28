<?php

namespace App\Http\Controllers;

use App\Models\MembershipPlan;
use Illuminate\Http\Request;

class MembershipPlanController extends Controller
{
    public function index()
    {
        return response()->json(MembershipPlan::all());
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string',
            'type' => 'required|in:daily,monthly,annual,family',
            'price' => 'required|numeric',
            'duration_days' => 'required|integer',
            'description' => 'nullable|string'
        ]);

        $plan = MembershipPlan::create($validated);
        return response()->json($plan, 201);
    }

    public function show(MembershipPlan $membershipPlan)
    {
        return response()->json($membershipPlan);
    }

    public function update(Request $request, MembershipPlan $membershipPlan)
    {
        $membershipPlan->update($request->all());
        return response()->json($membershipPlan);
    }

    public function destroy(MembershipPlan $membershipPlan)
    {
        $membershipPlan->delete();
        return response()->json(['message' => 'Plan deleted successfully']);
    }
}
