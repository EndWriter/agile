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

    {{-- Boucle sur les sections pour afficher chaque section avec son titre et les éléments contenus dedans --}}

    @if (isset($data['sections']) && !empty($data['sections']))

        @foreach ($data['sections'] as  $sections)

            @if (isset($sections['chapters']) && !empty($sections['chapters']))

                @foreach ($sections["chapters"] as $chapters)

                    @if (isset($chapters['is_visible']) && !empty($chapters['is_visible']) && $chapters['is_visible'])

                        @if(isset($chapters['type']) && !empty($chapters['type']) && !empty($chapters['json']) && $chapters['json'] !== null)

                            {{-- Condition pour l'affichage de la couverture --}}
                        
                            @if ($chapters['type'] == "Front cover")
                        
                                {{-- Affichage de la couverture --}}

                                @include('pdf.pdf-program.pages.front-cover')

                            @endif
                        
                        @endif

                    @endif

                @endforeach
                
            @endif

        @endforeach

    @endif

</body>
</html>