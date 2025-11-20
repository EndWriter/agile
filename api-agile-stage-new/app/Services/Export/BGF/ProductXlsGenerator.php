<?php

namespace App\Services\Export\BGF;

use App\Models\Product;
use Carbon\Carbon;

class ProductXlsGenerator
{
    protected $query;
    protected $writer;
    protected $increment = 1;

    protected $certifiers = [];

    public function __construct($query)
    {
        $this->query = $query;

        $this->certifiers = \App\Models\Certifier::pluck('name', 'id')->toArray();
    }

    protected function getMapping()
    {
        return [
            "index" => ['Sur site', 'sur Fiche', 'getIncrement'],
            "Titre de la formation" => [1, 1, 'getTitle'],
            "Type de fiche" => [1, 1, fn ($product) => $product->public_type?->name ?? ''],
            "Formation Active (1) Inactive (0)" => [0, 0, 1],
            "Libellé long du niveau" => [0, 0, fn ($product) => $product->formation?->element?->certification?->type->name ?? ''],
            "Abrégé formation" => [1, 1, fn ($product) => $product->short_title ?? ''],
            "Abrégé Niveau" => [1, 1, fn ($product) => $product->formation?->level_description ?? ''],
            "Niveau de qualification" => [1, 1, fn ($product) => $product->formation?->level ?? ''],
            "Codification interne" => [0, 0, fn ($product) => $product->internal_code ?? ''],
            "Code Diplôme" => [0, 0, null],
            "Code RNCP ou RS" => [1, 1, 'getExternalCode'],
            "Date d’échéance de l’enregistrement RNCP ou RS" => [0, 0, 'getExternalEndDate'],
            "Nom du certificateur" => [1, 1, 'getCertifierName'],
            "Lien France compétences" => [1, 1, 'getExternalUrl'],
            "Date de publication de la fiche sur France Compétence" => [1, 1, 'getExternalCreationDate'],
            "Intitulé exact de la certification" => [1, 1, fn ($product) => $product->title ?? ''],
            "Mise à jour le" => [1, 1, fn ($product) => $this->formatDate($product->updated_at)],
            "Site(s) Gestionnaire(s)" => [1, 0, fn($product) => $this->getFormationSite($product, 1, true)],
            "Lieu de formation 1" => [1, 1, fn($product) => $this->getFormationSite($product, 1, false)],
            "Lieu de formation 2" => [1, 1, fn($product) => $this->getFormationSite($product, 2, false)],
            "Lieu de formation 3" => [1, 1, fn($product) => $this->getFormationSite($product, 3, false)],
            "Lieu de formation 4" => [1, 1, fn($product) => $this->getFormationSite($product, 4, false)],
            "Lieu de formation 5" => [1, 1, fn($product) => $this->getFormationSite($product, 5, false)],
            "Lieu de formation 6" => [1, 1, fn($product) => $this->getFormationSite($product, 6, false)],
            "Le Métier" => [1, 1, fn($product) => $this->getFormationField($product, 'formation_job_description')],
            "Objectifs de la formation" => [1, 1, fn($product) => $this->getFormationField($product, 'formation_objectives')],
            "Possibilités d'applications pratiques en entreprise" => [1, 1, fn($product) => $this->getFormationField($product, 'formation_practical_applications')],
            "Prérequis" => [1, 1, fn($product) => $this->getProductField($product, 'product_prerequisites')],
            "public" => [1, 1, fn($product) => $this->getProductField($product, 'product_public')],
            "Gestion du handicap" => [1, 1, fn($product) => $this->getFormationField($product, 'formation_handicap')],
            "Durée de la formation" => [1, 1, fn($product) => $this->getFormationField($product, 'formation_duration')],
            "Rythme de la formation" => [1, 1, fn($product) => $this->getFormationField($product, 'formation_training_pace')],
            "Modaliés d'accès à la formation" => [1, 1, fn($product) => $this->getProductField($product, 'product_access')],
            "Délai d'accès" => [1, 1, fn($product) => $this->getProductField($product, 'formation_delay')],
            "Coût de la formation" => [1, 1, fn($product) => $this->getProductField($product, 'product_cost')],
            "candidater en ligne" => [0, 1, null],
            "Pour plus d'informations" => [1, 1, fn($product) => $this->getProductField($product, 'product_contacts')],
            "Programme" => [1, 1, fn($product) => $this->getFormationField($product, 'formation_program')],
            "Bloc de compétences N°1" => [1, 0, fn($product) => $this->getBlockName($product, 1)],
            "Compétences du bloc 1" => [1, 0, fn($product) => $this->getBlockSkills($product, 1)],
            "Bloc de compétences N°2" => [1, 0, fn($product) => $this->getBlockName($product, 2)],
            "Compétences du bloc 2" => [1, 0, fn($product) => $this->getBlockSkills($product, 2)],
            "Bloc de compétences N°3" => [1, 0, fn($product) => $this->getBlockName($product, 3)],
            "Compétences du bloc 3" => [1, 0, fn($product) => $this->getBlockSkills($product, 3)],
            "Bloc de compétences N°4" => [1, 0, fn($product) => $this->getBlockName($product, 4)],
            "Compétences du bloc 4" => [1, 0, fn($product) => $this->getBlockSkills($product, 4)],
            "Bloc de compétences N°5" => [1, 0, fn($product) => $this->getBlockName($product, 5)],
            "Compétences du bloc 5" => [1, 0, fn($product) => $this->getBlockSkills($product, 5)],
            "Bloc de compétences N°6" => [1, 0, fn($product) => $this->getBlockName($product, 6)],
            "Compétences du bloc 6" => [1, 0, fn($product) => $this->getBlockSkills($product, 5)],
            "Bloc de compétences N°7" => [1, 0, fn($product) => $this->getBlockName($product, 7)],
            "Compétences du bloc 7" => [1, 0, fn($product) => $this->getBlockSkills($product, 7)],
            "Bloc de compétences N°8" => [1, 0, fn($product) => $this->getBlockName($product, 8)],
            "Compétences du bloc 8" => [1, 0, fn($product) => $this->getBlockSkills($product, 8)],
            "Bloc de compétences N°9" => [1, 0, fn($product) => $this->getBlockName($product, 9)],
            "Compétences du bloc 9" => [1, 0, fn($product) => $this->getBlockSkills($product, 9)],
            "Bloc de compétences N°10" => [1, 0, fn($product) => $this->getBlockName($product, 10)],
            "Compétences du bloc 10" => [1, 0, fn($product) => $this->getBlockSkills($product, 10)],
            "Bloc de compétences N°11" => [1, 0, fn($product) => $this->getBlockName($product, 11)],
            "Compétences du bloc 11" => [1, 0, fn($product) => $this->getBlockSkills($product, 11)],
            "Bloc de compétences N°12" => [1, 0, fn($product) => $this->getBlockName($product, 12)],
            "Compétences du bloc 12" => [1, 0, fn($product) => $this->getBlockSkills($product, 12)],
            "Bloc de compétences N°13" => [1, 0, fn($product) => $this->getBlockName($product, 13)],
            "Compétences du bloc 13" => [1, 0, fn($product) => $this->getBlockSkills($product, 13)],
            "Bloc de compétences N°14" => [1, 0, fn($product) => $this->getBlockName($product, 14)],
            "Compétences du bloc 14" => [1, 0, fn($product) => $this->getBlockSkills($product, 14)],
            "Bloc de compétences N°15" => [1, 0, fn($product) => $this->getBlockName($product, 15)],
            "Compétences du bloc 15" => [1, 0, fn($product) => $this->getBlockSkills($product, 15)],
            "Méthodes mobilisées" => [1, 1, fn($product) => $this->getFormationField($product, 'formation_method')],
            "Modalités d'évaluation" => [1, 1, fn($product) => $this->getFormationField($product, 'formation_evaluation')],
            "Les + de la formation" => [1, 1, fn($product) => $this->getFormationField($product, 'formation_training_benefits')],
            "Nos résultats en un clic" => [0, 1, fn ($product) => ($product->public_type?->name == 'FI') ? 'https://formation-industries-ca.fr/indicateurs/': ''],
            "Débouchés professionnels" => [1, 1, fn($product) => $this->getFormationField($product, 'formation_career_opportunities')],
            "Poursuites d’étude" => [1, 1, fn($product) => $this->getFormationField($product, 'formation_further_study')],
            "Domaine" => [1, 1, fn($product) => $product->formation?->domain?->name ?? ''],
            "Formations similaires" => [1, 1, 'getSimilarFormations'],
            "Photo" => [1, 1, null],
            "Status" => [0, 0, 1],
        ];
    }

    public function generate($filename)
    {
        $this->writer = \Spatie\SimpleExcel\SimpleExcelWriter::streamDownload($filename);

        $this->writer->nameCurrentSheet('Matrice v2');
        $this->makeHeaders();

        $products = $this->query->get();
        foreach ($products as $product) {
            $this->makeRow($product);
        }

        $this->writer->toBrowser();
    }

    protected function getIncrement()
    {
        return $this->increment++;
    }

    protected function getTitle($product)
    {
        $title = $product->title ?? '';
        // remove those characters ,.;!?:/\<>"#%*µ$£[]{}=~&[]@+¤_()
        $title = preg_replace('/[,\.;!?:\/\\\<>\"#%\*\µ£\[\]\{\}\=\~&\@\+\¤\_()]/', '', $title);

        // remove accents and convert to uppercase
        $title = iconv('UTF-8', 'ASCII//TRANSLIT//IGNORE', $title);
        return strtoupper($title);
    }

    protected function getExternalCode($product)
    {
        $item = $this->getFormationElementItem($product);

        return $item ? $item->external_code : null;
    }

    protected function getExternalEndDate($product)
    {
        $item = $this->getFormationElementItem($product);

        return $item ? $this->formatDate($item->external_end_date) : null;
    }

    protected function getCertifierName($product)
    {
        $item = $this->getFormationElementItem($product);

        if ($item && $item->certifier_id) {
            return @$this->certifiers[$item->certifier_id] ?? '';
        }

        return null;
    }

    protected function getExternalUrl($product)
    {
        $item = $this->getFormationElementItem($product);

        return $item ? $item->external_url : null;
    }

    protected function getExternalCreationDate($product)
    {
        $item = $this->getFormationElementItem($product);

        return $item ? $this->formatDate($item->external_creation_date) : null;
    }

    protected function getFormationElementItem($product)
    {
        $element = $product->formation?->element ?? null;
        if (!$element) {
            return null;
        }

        return $element->certification
            ?: $element->block
            ?: $element->skill;
    }

    protected function getFormationSite($product, int $index, bool $admin)
    {
        $site = $product->formation?->sites->filter(function ($site) use ($admin) {
            return $site->pivot->is_administrating_site == $admin;
        })->skip($index - 1)->first();

        return $site ? $site->name : '';
    }

    protected function getProductField($product, $key)
    {
        return $product->fields->filter(function ($field) use ($key) {;
            return $field->name == $key;
        })->first()?->content ?? '';
    }

    protected function getFormationField($product, $key)
    {
        return $product->formation?->fields->filter(function ($field) use ($key) {;
            return $field->name == $key;
        })->first()?->content ?? '';
    }

    protected function getBlockName($product, $index)
    {
        $block = $this->findBlock($product, $index);

        return $block ? $block->title : '';
    }

    protected function getBlockSkills($product, $index)
    {
        $block = $this->findBlock($product, $index);

        if (!$block) {
            return '';
        }

        $skills = $block->skills
            ->pluck('title')
            ->map(function ($title) {
                return trim($title, '- ');
            })
            ->toArray();

        return implode(PHP_EOL. '- ', $skills);
    }

    protected function findBlock($product, $index)
    {
        $block = $product->formation?->element?->block;
        if ($block) {
            if ($index > 1) {
                // only one block is available
                return null;
            }
            return $block;
        }

        return $product->formation?->element?->certification?->blocks->skip($index - 1)->first() ?? null;
    }

    protected function getSimilarFormations($product)
    {
        if (!$product->similar_products_relation) {
            return null;
        }

        $similars = Product::where('similar_products_relation', $product->similar_products_relation)
            ->where('id', '!=', $product->id)
            ->pluck('title')
            ->toArray();

        return implode(' / ', $similars);
    }


    private function makeHeaders()
    {
        $this->writer->addHeader(array_keys($this->getMapping()));

        $this->writer->addRow(array_map(function($header) {
            return $header[0];
        }, $this->getMapping()));

        $this->writer->addRow(array_map(function($header) {
            return $header[1];
        }, $this->getMapping()));
    }

    private function makeRow($product)
    {
        $this->writer->addRow(array_map(function($mapping) use ($product) {

            $callback = $mapping[2] ?? null;

            if ($callback) {
                if (is_callable($callback)) {
                    return $callback($product);
                }

                if (method_exists($this, $callback)) {
                    return $this->$callback($product);
                }
            }

            return $callback;
        }, $this->getMapping()));
    }

    private function formatDate($date)
    {

        if (!$date) {
            return null;
        }

        return Carbon::parse($date)->format('d/m/Y');
    }

}
