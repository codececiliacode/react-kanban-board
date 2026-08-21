<?php

namespace Database\Seeders;

use App\Models\TaskStatus;
use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        TaskStatus::create([
            'name' => 'To Do',
        ]);
        TaskStatus::create([
            'name' => 'In Progress',
        ]);
        TaskStatus::create([
            'name' => 'Testing',
        ]);
        TaskStatus::create([
            'name' => 'Completed',
        ]);
    }
}
