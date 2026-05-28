<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class MembershipPlan extends Model
{
    use SoftDeletes;
    protected $fillable = ['name', 'type', 'price', 'duration_days', 'description'];
    
    protected $casts = [
        'price' => 'decimal:2',
    ];

    public function memberships() { return $this->hasMany(Membership::class, 'plan_id'); }
}
