<!DOCTYPE html>
<html>
<head>
    <title>Page</title>
    <meta charset="utf-8"/>
    <link rel="stylesheet" href="../resources/css/reset.css">
    <link rel="stylesheet" href="../resources/css/pdf_product.css">
    <link href="../storage/svg/style.css" rel="stylesheet">
</head>

{{-- Resize au niveau du titre si il est sur 2 lignes --}}

@php
    function AutoMarginBody($string) {
        $taille = strlen(trim($string));
        $nombreDeSeuilsDepasses = floor($taille / 70);
        $valeurFinale = 100 + ($nombreDeSeuilsDepasses * 15);
        return $valeurFinale;
    }

    $string = $data['title'];
   

    $finalMargin = AutoMarginBody($string);
@endphp

<style>
    body {
        margin-top: <?= $finalMargin ?>px;
    }
</style>

<body>
    {{-- Affichage des svg --}}

    @include('pdf.global-pdf-components.svg-type')

    {{-- Affichage du header --}}

    @include('pdf.global-pdf-components.pdf-header')

    {{-- Affichage du footer --}}

    @include('pdf.global-pdf-components.pdf-footer')

    {{-- Ajout du code et de la date au footer --}}

    <div class="date-section">

        <div class="date-container">
            
            @if(isset($data['internal_code']) && !empty($data['internal_code']))
                <div class="update-container">
                    <p>Code {{ $data['internal_code'] }}</p>
                </div>
            @endif

            @if(isset($data['last_modif']) && !empty($data['last_modif']))
                <div class="create-container">
                    <p>Mis à jour le {{ (new IntlDateFormatter('fr_FR', IntlDateFormatter::NONE, IntlDateFormatter::NONE, null, null, 'd MMMM yyyy'))->format(new DateTime($data['last_modif'])) }}</p>
                </div>
            @endif

        </div>

    </div>

    {{-- Partie des champs du produit --}}

    @include('pdf.pdf-formation.pages.product-content')

    @if ($data['type'] !== 'MODULE')

        <div class="page-break"></div>

        {{-- Partie Synthèse des durées --}}

        @include('pdf.pdf-formation.pages.duration-summary')

        <div class="page-break"></div>

        {{-- Partie Formation --}}

        @include('pdf.pdf-formation.pages.product-description')

    @endif

</body>
</html>
