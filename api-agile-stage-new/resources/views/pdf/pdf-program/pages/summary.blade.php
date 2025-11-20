<!DOCTYPE html>
<html>
<head>
    <title>Page</title>
    <meta charset="utf-8"/>
    <link rel="stylesheet" href="../resources/css/reset.css">
    <link rel="stylesheet" href="../resources/css/pdf_product.css">
    <link href="../storage/svg/style.css" rel="stylesheet">
</head>

<body>

    @php
        $totalPages = 0;
        foreach ($data['sections'] as $section) {
            if (isset($section['chapters']) && !empty($section['chapters'])) {
                foreach ($section['chapters'] as $chapter) {
                    if (isset($chapter['is_visible']) && $chapter['is_visible'] &&
                        isset($chapter['type']) && !empty($chapter['type']) &&
                        isset($chapter['json']) && !empty($chapter['json'])
                    ) {
                        $totalPages++;
                    }
                }
            }
        }
        $currentPage = 0;
    @endphp

    @php
        $taille = strlen(trim($data['title']));
        if(strlen(trim($data['title'])) >= 65) {
            $valeurFinale = 105;
        } else {
             $valeurFinale = 100;
        }
    @endphp

    <style>
        body {
            margin-top: <?= $valeurFinale ?>px;
        }
    </style>

<div class="cadre bg-uimm-blue-3 cadre-container mt-10">
    <div class="pratique_title_container">
        <p class="title_pratique">Sommaire</p>
    </div>
</div>

@if(isset($tocArray) && !empty($tocArray))
    @foreach ($tocArray as $title => $toc)
        <div class="som-container">
            <div class="som-row">
                <p class="som-title">{{ $title }}</p>
                <div class="som-separator"></div>
                <p class="som-page">P.{{ $toc['page']+1 }}</p>
            </div>
            {{-- @if (!empty($toc['produits']))
                @foreach ($toc['produits'] as $produit)
                <div class="som-row">
                    <p class="som-title">{{ $produit['title'] }}</p>
                    <div class="som-separator"></div>
                    <p class="som-page">P.{{ $produit['page'] }}</p>
                </div>
                @endforeach
            @endif --}}
        </div>
    @endforeach

@elseif (!isset($tocArray))
    @if (isset($data['sections']) && !empty($data['sections']))
        @foreach ($data['sections'] as  $sections)
            @if (isset($sections['chapters']) && !empty($sections['chapters']))
                @if (isset($sections['section']["name"]) && !empty($sections['section']["name"]))
                    @if($sections['section']["name"] !== "Pages de garde" && !empty($sections["chapters"]))
                        <div class="som-container">
                            <div class="som-row">
                                <p class="som-title">{!! $sections['section']["name"] !!}</p>
                                <div class="som-separator"></div>
                                <p class="som-page">P.1</p>
                            </div>
                            {{-- @if (!empty($toc['produits']))
                                @foreach ($toc['produits'] as $produit)
                                    <p>{{ $produit['title'] }} (Page {{ $produit['page'] }})</p>
                                @endforeach
                            @endif --}}
                        </div>
                    @endif
                @endif
                @foreach ($sections["chapters"] as $chapters)
                    @if (isset($chapters['is_visible']) && !empty($chapters['is_visible']) && $chapters['is_visible'])
                        @if(isset($chapters['type']) && !empty($chapters['type']) && !empty($chapters['json']) && $chapters['json'] !== null || $chapters['type'] === "Summary")
                            @if ($chapters['type'] == "Formation")

                            @endif

                            @if ($chapters['type'] == "Comercial")

                            @endif
                        @endif
                    @endif
                @endforeach
            @endif
        @endforeach
    @endif
@endif

    {{-- Affichage du footer --}}

    @include('pdf.global-pdf-components.pdf-footer')

    {{-- Affichage du header --}}

    @include('pdf.global-pdf-components.pdf-header')

</body>
</html>