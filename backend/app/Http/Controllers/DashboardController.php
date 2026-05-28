<?php

namespace App\Http\Controllers;

use App\Models\User;
use App\Models\Booking;
use App\Models\Payment;
use App\Models\Attendance;
use Illuminate\Http\Request;

class DashboardController extends Controller
{
    public function getStats()
    {
        $totalCustomers = User::where('role', 'customer')->count();
        $todayBookings = Booking::whereDate('booking_date', today())->count();
        $todayRevenue = Payment::where('status', 'completed')->whereDate('created_at', today())->sum('amount');
        $activeInside = Attendance::whereNull('check_out_time')->count();

        // Revenue over last 7 days
        $weeklyRevenue = Payment::where('status', 'completed')
            ->where('created_at', '>=', now()->subDays(7))
            ->selectRaw('DATE(created_at) as date, SUM(amount) as total')
            ->groupBy('date')
            ->orderBy('date')
            ->get();

        return response()->json([
            'total_customers' => $totalCustomers,
            'today_bookings' => $todayBookings,
            'today_revenue' => $todayRevenue,
            'active_inside' => $activeInside,
            'weekly_revenue' => $weeklyRevenue
        ]);
    }
}
