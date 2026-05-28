<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;

class StaffController extends Controller
{
    public function index()
    {
        return response()->json(User::withTrashed()->where('role', 'staff')->orderBy('name', 'asc')->get());
    }

    public function update(Request $request, User $staff)
    {
        if ($staff->role !== 'staff') {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users,email,'.$staff->id,
            'password' => 'nullable|string|min:8',
        ]);

        $staff->name = $request->name;
        $staff->email = $request->email;
        if ($request->password) {
            $staff->password = \Illuminate\Support\Facades\Hash::make($request->password);
        }
        $staff->save();

        return response()->json(['message' => 'Staff member updated', 'user' => $staff]);
    }

    public function destroy(User $staff)
    {
        if ($staff->role !== 'staff') {
            return response()->json(['message' => 'Unauthorized'], 403);
        }
        $staff->delete();
        return response()->json(['message' => 'Staff member removed']);
    }

    public function restore($id)
    {
        $staff = User::withTrashed()->findOrFail($id);
        if ($staff->role !== 'staff') {
            return response()->json(['message' => 'Unauthorized'], 403);
        }
        $staff->restore();
        return response()->json(['message' => 'Staff member restored']);
    }
}
