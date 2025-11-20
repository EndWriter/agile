<?php

namespace App\Console\Commands;

use App\Helpers\PhpHelper;
use App\Models\UserToken;
use Illuminate\Console\Command;
use Symfony\Component\Console\Attribute\AsCommand;

#[AsCommand(name: 'agile:migrate')]
class Migrate extends Command
{
    /**
     * The console command name.
     *
     * @var string
     */
    protected $signature = 'agile:migrate';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Run migration on all databases';

    /**
     * Execute the console command.
     *
     * @return void
     */
    public function handle(): void
    {
        $poleFormations = [
            "adour" => "Pôle formation UIMM ADOUR",
            "alsace" => "Pôle formation UIMM ALSACE",
            "auvergne" => "Pôle formation UIMM AUVERGNE",
            "21-71" => "Pôle formation UIMM BOURGOGNE 21-71",
            "58-89" => "Pôle formation UIMM BOURGOGNE 58-89",
            "bretagne" => "Pôle formation UIMM BRETAGNE",
            "cfai-centre-val-de-loire" => "Pôle formation UIMM CENTRE VAL DE LOIRE (CFAI)",
            "champagne-ardenne" => "Pôle formation UIMM CHAMPAGNE ARDENNE",
            "ESE" => "Pôle formation UIMM EURE SEINE ESTUAIRE",
            "territoire-de-flandre" => "Pôle formation UIMM FLANDRE MARITIME",
            "franche-comte" => "Pôle formation UIMM FRANCHE COMTE",
            "grand-ouest-normandie" => "Pôle formation UIMM GRAND OUEST NORMANDIE",
            "etudoc-formavenir" => "Pôle formation UIMM HAUTE-SAVOIE",
            "aforp" => "Pôle formation UIMM ILE DE FRANCE (GROUPE AFORP)",
            "mecavenir" => "Pôle formation UIMM ILE de France (MECAVENIR)",
            "isere" => "Pôle formation UIMM ISERE",
            "afpi-limousin" => "Pôle formation UIMM NOUVELLE-AQUITAINE (CFAI LIMOUSIN)",
            "loire" => "Pôle formation LOIRE DROME ARDECHE",
            "lorraine" => "Pôle formation UIMM LORRAINE",
            "aquitaine" => "Maison de l'Industrie Pôle formation UIMM NOUVELLE-AQUITAINE",
            "afpi-npdc" => "Pôle formation UIMM NORD-PAS DE CALAIS (AFPI FORMATION - AFPI ALTERNANCE)",
            "languedoc-roussillon" => "Pôle formation UIMM OCCITANIE (LANGUEDOC ROUSSILLON)",
            "midi-pyrenees" => "Pôle formation UIMM OCCITANIE (MIDI PYRENEES)",
            "pdl" => "Pôle formation UIMM PAYS DE LA LOIRE",
            "poitou-charentes" => "Pôle formation UIMM NOUVELLE-AQUITAINE (POITOU CHARENTES)",
            "promeo" => "PROMEO UIMM PICARDIE",
            "rouen-dieppe" => "Pôle formation UIMM ROUEN-DIEPPE",
            "savoie" => "Pôle formation UIMM SAVOIE",
        ];

        foreach ($poleFormations as $key => $poleFormation) {
            if (PhpHelper::checkPole($key)) {
                $this->info("Migrations pour $poleFormation started.");
                PhpHelper::setDatabase($key);
                $this->call('migrate', ['--force' => true]);
                $this->info("Migrations pour $poleFormation completed.");
            } else {
                $this->warn("Pole formation $poleFormation n\'existe pas.");
            }
        }
    }
}
