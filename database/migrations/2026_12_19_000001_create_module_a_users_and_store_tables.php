<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Str;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->char('uuid', 36)->nullable()->after('id');
            $table->string('phone', 30)->nullable()->after('email');
            $table->enum('role', ['owner', 'admin', 'customer'])->default('customer')->after('password');
            $table->boolean('is_active')->default(true)->after('role');

            $table->index('role');
            $table->index('is_active');
        });

        DB::table('users')
            ->whereNull('uuid')
            ->orderBy('id')
            ->each(function (object $user): void {
                DB::table('users')
                    ->where('id', $user->id)
                    ->update(['uuid' => (string) Str::uuid()]);
            });

        Schema::table('users', function (Blueprint $table) {
            $table->char('uuid', 36)->nullable(false)->unique()->change();
        });

        Schema::create('user_addresses', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained('users')->cascadeOnDelete();
            $table->string('recipient_name', 150);
            $table->string('phone', 30);
            $table->string('province', 100);
            $table->string('city', 100);
            $table->string('district', 100);
            $table->string('subdistrict', 100);
            $table->string('everpro_subdistrict_id', 50)->nullable()->index();
            $table->string('postal_code', 10);
            $table->text('full_address');
            $table->decimal('latitude', 10, 7)->nullable();
            $table->decimal('longitude', 10, 7)->nullable();
            $table->boolean('is_default')->default(false);
            $table->timestamps();

            $table->index(['user_id', 'is_default']);
        });

        Schema::create('store_profile', function (Blueprint $table) {
            $table->id();
            $table->string('store_name', 150);
            $table->string('phone', 30);
            $table->string('origin_subdistrict_id', 50)->nullable();
            $table->string('origin_postal_code', 10)->nullable();
            $table->text('origin_address');
            $table->decimal('origin_latitude', 10, 7)->nullable();
            $table->decimal('origin_longitude', 10, 7)->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('store_profile');
        Schema::dropIfExists('user_addresses');

        Schema::table('users', function (Blueprint $table) {
            $table->dropUnique(['uuid']);
            $table->dropIndex(['role']);
            $table->dropIndex(['is_active']);
            $table->dropColumn(['uuid', 'phone', 'role', 'is_active']);
        });
    }
};
