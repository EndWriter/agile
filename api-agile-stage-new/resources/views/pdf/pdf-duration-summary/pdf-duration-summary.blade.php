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
    {{-- Affichage du footer --}}

    @include('pdf.global-pdf-components.pdf-footer')

    {{-- Affichage du header --}}

    @include('pdf.global-pdf-components.pdf-header')

    {{-- Boucle sur les sections pour afficher chaque section avec son titre et les éléments contenus dedans --}}

    @if (isset($data['sections']) && !empty($data['sections']))

    @php $chapterIndex = 0; 
    $sectionIndex = 0;
    @endphp

        @foreach ($data['sections'] as  $sections)

            @if (isset($sections['chapters']) && !empty($sections['chapters']))

                @foreach ($sections["chapters"] as $chapters)

                    @if (isset($chapters['is_visible']) && !empty($chapters['is_visible']) && $chapters['is_visible'])

                        @if(isset($chapters['type']) && !empty($chapters['type']) && !empty($chapters['json']) && $chapters['json'] !== null)

                            {{-- Condition pour l'affichage de la synthèse des durées --}}
                            
                            @if ($chapters['type'] === "Duration summary")

                                {{-- Affichage des synthèses des durées --}}

                                @include('pdf.pdf-program.pages.duration-summary')

                            @endif
                        
                        @endif

                    @endif

                @endforeach
                
            @endif

        @endforeach

    @endif
</body>
</html>