<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\CustomerController;
use App\Http\Controllers\MembershipPlanController;
use App\Http\Controllers\MembershipController;
use App\Http\Controllers\PaymentController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\SettingController;
use App\Http\Controllers\StaffController;

// Public routes
Route::post('/login', [AuthController::class, 'login']);
Route::post('/register', [AuthController::class, 'register']);

// Protected routes
Route::middleware('auth:sanctum')->group(function () {
    Route::post('/logout', [AuthController::class, 'logout']);
    // Profile
    Route::put('/profile', [AuthController::class, 'updateProfile']);
    Route::post('/admin/register-staff', [AuthController::class, 'registerStaff']);

    // Settings
    Route::get('/settings', [SettingController::class, 'index']);
    Route::post('/settings', [SettingController::class, 'update']);
    Route::get('/settings/gcash-qr', [SettingController::class, 'getGcashQr']);

    // Dashboard
    Route::get('/dashboard/stats', [DashboardController::class, 'stats']);
    Route::get('/dashboard/revenue', [DashboardController::class, 'revenue']);

    // Customers (Users)
    Route::apiResource('customers', CustomerController::class);
    Route::apiResource('staff', StaffController::class);
    Route::post('/staff/{id}/restore', [StaffController::class, 'restore']);

    // Memberships
    Route::apiResource('membership-plans', MembershipPlanController::class);
    Route::apiResource('memberships', MembershipController::class);
    Route::post('/memberships/{membership}/cancel', [MembershipController::class, 'cancel']);

    // Payments
    Route::apiResource('payments', PaymentController::class);

    // Temporary Fix for Database Schema
    Route::get('/fix-db', function() {
        try {
            \Illuminate\Support\Facades\DB::statement("ALTER TABLE memberships MODIFY COLUMN status ENUM('active', 'expired', 'cancelled', 'pending') DEFAULT 'pending'");
            return "Database synchronized successfully.";
        } catch (\Exception $e) {
            return "Sync failed: " . $e->getMessage();
        }
    });
});