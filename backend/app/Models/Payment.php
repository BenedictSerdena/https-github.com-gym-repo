<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Payment extends Model
{
    protected $fillable = ['user_id', 'membership_id', 'amount', 'payment_method', 'status', 'transaction_id', 'payment_proof'];
    
    protected $casts = [
        'amount' => 'decimal:2',
    ];

    public function user() { return $this->belongsTo(User::class); }
    public function membership() { return $this->belongsTo(Membership::class); }
}
