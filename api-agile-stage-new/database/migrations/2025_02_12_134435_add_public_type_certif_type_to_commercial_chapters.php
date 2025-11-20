<?php

use App\Enums\ProgramStatus;
use App\Enums\PublicType;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('commercial_chapters', function (Blueprint $table) {
            $table->enum("public_type", PublicType::map())->nullable(true)->default(null);  
            $table->foreignId('certification_type_id')->nullable(true)->constrained("certification_types");
            $table->enum('status', ProgramStatus::map())->default('brouillon');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('commercial_chapters', function (Blueprint $table) {
            $table->dropForeign(["certification_type_id"]);
            $table->dropColumn("public_type");  
            $table->dropColumn("certification_type_id");  
            $table->dropColumn("status");  
        });
    }
};
