<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;
use Illuminate\Database\Eloquent\SoftDeletes;

class User extends Authenticatable
{
    use HasApiTokens, HasFactory, Notifiable, SoftDeletes;

    protected $fillable = [
        'name', 'email', 'password', 'role', 'phone', 'address', 'photo',
    ];

    protected $hidden = [
        'password', 'remember_token',
    ];

    protected $casts = [
        'email_verified_at' => 'datetime',
        'password' => 'hashed',
    ];

    public function staff() { return $this->hasOne(Staff::class); }
    public function memberships() { return $this->hasMany(Membership::class); }
    public function bookings() { return $this->hasMany(Booking::class); }
    public function partyBookings() { return $this->hasMany(PartyBooking::class); }
    public function waivers() { return $this->hasMany(Waiver::class); }
    public function attendances() { return $this->hasMany(Attendance::class); }
    public function payments() { return $this->hasMany(Payment::class); }
}
