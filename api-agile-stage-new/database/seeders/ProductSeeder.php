<?php

namespace Database\Seeders;

// use App\Enums\CertificationType;
use App\Enums\ProductStatus;
use App\Http\Controllers\Api\HistorieController as ApiHistorieController;
use App\Http\Controllers\HistorieController;
use App\Models\Formation;
use App\Models\Funder;
use App\Models\Product;
use App\Models\ProductField;
use App\Models\ProductFieldType;
use App\Models\ProductFunders;
use App\Models\Site;
use App\Models\User;
use Carbon\Carbon;
use Illuminate\Database\Seeder;
use DB;

class ProductSeeder extends Seeder
{
    public function run()
    {
        $productsData = [];

        // Créer 30 produits
        for ($i = 1; $i <= 10; $i++) {
            $productsData[] = [
                'title' => 'Product ' . $i,
                'status' => 'brouillon',
                'internal_code' => 'Int code ' . $i,
                'external_code' => 'Ext code ' . $i,
                'public_type' => 'FC',
                'accreditation_month_duration' => 1,
                'is_custom' => true,
                'short_title' => 'Pro-' . $i,
                'domain_id' => rand(1, 3), // Exemple de domaine aléatoire
                'level' => 0, // Exemple de niveau aléatoire
                'level_description' => 'Bachelor', // Description de niveau aléatoire
            ];
        }

        foreach ($productsData as $index => $productData) {
            $product = Formation::create([
                'title' => $productData['title'],
                'status' => ProductStatus::from('brouillon'),
                'internal_code' => $productData['internal_code'],
                'accreditation_month_duration' => $productData['accreditation_month_duration'],
                'is_custom' => $productData['is_custom'],
                'short_title' => $productData['short_title'],
                // 'domain_id' => $productData['domain_id'],
                // 'level' => $productData['level'],
                // 'level_description' => $productData['level_description'],
                'created_at' => Carbon::now("Europe/Paris"),

                'created_by' => 1
            ]);

            $sites = Site::all();

            foreach ($sites as $index => $site) {
                if ($index < (count($sites) - 2)) {

                    $product->sites()->attach($site->id, [
                        'is_administrating_site' => false,
                        'is_training_site' => true
                    ]);
                }
            }
        }
        // Insertion des produits
        foreach ($productsData as $index => $productData) {
            $product = Product::create([
                'title' => $productData['title'],
                'status' => ProductStatus::from('brouillon'),
                'internal_code' => $productData['internal_code'],
                'short_title' => $productData['short_title'],
                // 'domain_id' => $productData['domain_id'],
                // 'level' => $productData['level'],
                // 'level_description' => $productData['level_description'],
                'created_at' => Carbon::now("Europe/Paris"),
                'formation_id' => Formation::first()->id,
                'created_by' => 1
            ]);

            $user = User::find(1);
            $historyController = new ApiHistorieController();
            $historyController->addEvent($product->id, "product", $user);

            // $fieldTypes = ProductFieldType::all();
            // foreach ($fieldTypes as $fieldType) {
            //     if ($fieldType->name == "domain") {
            //         ProductField::create([
            //             'product_id' => $product->id,
            //             'title' => $fieldType->name,
            //             'content' => 'Technologie',
            //             'type_id' => $fieldType->id,
            //         ]);
            //     }
            //     ProductField::create([
            //         'product_id' => $product->id,
            //         'title' => $fieldType->name,
            //         'content' => 'Exemple de contenu',
            //         'type_id' => $fieldType->id,
            //     ]);
            // }

            $productFunders = Funder::all();
            foreach ($productFunders as $productFunder) {
                ProductFunders::updateOrInsert([
                    'product_id' => $product->id,
                    'funder_id' => $productFunder->id,
                ]);
            }
        }
    }
}
