<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;
use App\Models\MembershipPlan;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // Admin
        User::create([
            'name' => 'Admin User',
            'email' => 'admin@fitnespace.com',
            'password' => Hash::make('password'),
            'role' => 'admin',
        ]);

        // Staff
        User::create([
            'name' => 'Staff User',
            'email' => 'staff@fitnespace.com',
            'password' => Hash::make('password'),
            'role' => 'staff',
        ]);

        // Customer
        User::create([
            'name' => 'Customer User',
            'email' => 'customer@fitnespace.com',
            'password' => Hash::make('password'),
            'role' => 'customer',
        ]);

        // Membership Plans
        MembershipPlan::insert([
            ['name' => '1 Month Pass', 'type' => 'monthly', 'price' => 2500.00, 'duration_days' => 30],
            ['name' => '3 Months Pass', 'type' => 'monthly', 'price' => 6500.00, 'duration_days' => 90],
            ['name' => '1 Year Elite', 'type' => 'annual', 'price' => 20000.00, 'duration_days' => 365],
        ]);
    }
}
