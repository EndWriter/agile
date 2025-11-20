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
        if(strlen(trim($data['title'])) >= 120) {
            $valeurFinale = 115;
        } else {
             $valeurFinale = 100;
        }
    @endphp

    <style>
        body {
            margin-top: <?= $valeurFinale ?>px;
        }
    </style>

    {{-- Gestion des incones pour les cadres --}}

    @include('pdf.global-pdf-components.svg-type')

    {{-- Boucle sur les sections pour afficher chaque section avec son titre et les éléments contenus dedans --}}

    @if (isset($data['sections']) && !empty($data['sections']))

        @foreach ($data['sections'] as $indexSections => $sections)

            @if (isset($sections['chapters']) && !empty($sections['chapters']))

                @if (isset($sections['section']["name"]) && !empty($sections['section']["name"]))
                                
                    {{-- Affichage des titres des sections --}}

                    @if($sections['section']["name"] !== "Pages de garde" && !empty($sections["chapters"]))

                        <div class="duration-section bg-uimm-blue-3">

                            <div class="duration-container">

                                <div class="duration-title">
                                    <h1 id="{{ $sections['section']['name'] }}" class="duration-title-text text-uimm-white bold">{!! isset($data['pdf_title']) && !empty($data['pdf_title']) ? $data['pdf_title'] : $sections['section']["name"] !!}</h1>
                                </div>
                                
                                <div class="hour-formation-2">
                                    <p class="hour-formation-text-1 text-uimm-white">{{ isset($duration['sections'][$indexSections-1]["value"]) ? str_replace('.', ',', $duration['sections'][$indexSections-1]["value"]) : '0' }}h</p>
                                </div>

                            </div>

                        </div>

                    @endif

                @endif

                @foreach ($sections["chapters"] as $indexChapters => $chapters)

                    @if (isset($chapters['is_visible']) && !empty($chapters['is_visible']) && $chapters['is_visible'])

                        @if(isset($chapters['type']) && !empty($chapters['type']) && !empty($chapters['json']) && $chapters['json'] !== null)

                            @php $currentPage++; @endphp

                            {{-- Condition pour l'affichage de la couverture --}}
                        
                            @if ($chapters['type'] == "Front cover")
                        
                                {{-- Affichage de la couverture --}}

                                @include('pdf.pdf-program.pages.front-cover')

                            @endif

                            {{-- Condition pour l'affichage du sommaire --}}

                            {{-- @if ($chapters['type'] === "Summary")
                                
                                @include('pdf.pdf-program.pages.summary')

                            @endif --}}

                            {{-- Condition pour l'affichage de la synthèse des durées --}}
                            
                            @if ($chapters['type'] === "Duration summary")

                                {{-- Affichage des synthèses des durées --}}

                                @include('pdf.pdf-program.pages.duration-summary')


                            @endif

                            @if ($chapters['type'] === "Product description")

                                {{-- Affichage des produits --}}

                                @include('pdf.pdf-program.pages.product-description')

                            @endif

                            @if ($chapters['type'] === "Commercial")
                                
                                {{-- Affichage des fiches commerciale --}}

                                @include('pdf.pdf-program.pages.commercial')

                            
                            @endif

                            @if ($chapters['type'] === "Free page 1")

                                @if (isset($chapters['page_break']) && $chapters['page_break'] == "true")
                                    <div class="page-break"></div>
                                @endif

                                {{-- Affichage des pages libre --}}

                                @include('pdf.pdf-program.pages.free-page')

                            
                            @endif

                            @if ($chapters['type'] === "Free page 2")
                            
                                @if (isset($chapters['page_break']) && $chapters['page_break'] == "true")
                                    <div class="page-break"></div>
                                @endif

                                {{-- Affichage des pages libre --}}

                                @include('pdf.pdf-program.pages.free-page')

                            
                            @endif

                            @if ($chapters['type'] === "Free page 3")

                                @if (isset($chapters['page_break']) && $chapters['page_break'] == "true")
                                    <div class="page-break"></div>
                                @endif

                                {{-- Affichage des pages libre --}}

                                @include('pdf.pdf-program.pages.free-page')

                            
                            @endif

                            @if ($chapters['type'] === "Stage")

                                {{-- Affichage des stages --}}

                                @include('pdf.pdf-program.pages.stage')

                            
                            @endif

                            @if($currentPage <= $totalPages)
                                <div class="page-break"></div>
                            @endif
                        
                        @endif

                    @endif

                @endforeach
                
            @endif

        @endforeach

    @endif

    {{-- Affichage du footer --}}

    @include('pdf.global-pdf-components.pdf-footer')

    {{-- Affichage du header --}}

    @include('pdf.global-pdf-components.pdf-header')

</body>
</html>