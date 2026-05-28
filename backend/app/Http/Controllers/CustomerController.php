<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;

class CustomerController extends Controller
{
    public function index()
    {
        return response()->json(User::where('role', 'customer')->orderBy('created_at', 'desc')->get());
    }

    public function show(User $customer)
    {
        return response()->json($customer->load(['memberships']));
    }
}
