<?php

namespace App\Http\Controllers;

use App\Models\Setting;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class SettingController extends Controller
{
    public function index()
    {
        return response()->json(Setting::all()->pluck('value', 'key'));
    }

    public function update(Request $request)
    {
        $request->validate([
            'gcash_qr' => 'nullable|image|max:2048',
        ]);

        if ($request->hasFile('gcash_qr')) {
            $path = $request->file('gcash_qr')->store('settings', 'public');
            Setting::updateOrCreate(['key' => 'gcash_qr_path'], ['value' => $path]);
        }

        return response()->json(['message' => 'Settings updated successfully']);
    }

    public function getGcashQr()
    {
        $setting = Setting::where('key', 'gcash_qr_path')->first();
        return response()->json(['path' => $setting ? $setting->value : null]);
    }
}
