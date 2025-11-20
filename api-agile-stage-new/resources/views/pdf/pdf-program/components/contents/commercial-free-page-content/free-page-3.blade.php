<div class="w-4-5 py-6">

    {{-- Affichage du titre de la page --}}

    @if (isset($json['page_title']) && $json['page_title'] !== "")

        <div class="cadre bg-uimm-gray-1">
            <h2 id="{{ $json['page_title'] }}" class="main-title">{!! $json['page_title'] !!}</h2>
        </div>

    @endif

    {{-- Affichage du premier cadre de la page --}}

    @if ((isset($json['cadre_title_1']) && $json['cadre_title_1'] !== "") || isset($json['cadre_texte_1']) && $json['cadre_texte_1'] !== "")

        <div class="cadre bg-uimm-blue-4 mt-10">

            @if (isset($json['cadre_title_1'])  && $json['cadre_title_1'] !== "")
                <p class="title"> {!! $json['cadre_title_1']!!} </p>
            @endif

            @if (isset($json['cadre_texte_1']) && $json['cadre_texte_1'] !== "")

                <div class="cadre-text">
                    <p>{!! $json['cadre_texte_1'] !!}</p>
                </div>

            @endif

        </div>

    @endif

    {{-- Affichage du second cadre de la page --}}

    @if ((isset($json['cadre_title_2']) && $json['cadre_title_2'] !== "") || isset($json['cadre_texte_2']) && $json['cadre_texte_2'] !== "")

        <div class="cadre-white">

            @if (isset($json['cadre_title_2'])  && $json['cadre_title_2'] !== "")
                <p class="title text-uimm-blue-3"> {!! $json['cadre_title_2']!!} </p>
            @endif

            @if (isset($json['cadre_texte_2']) && $json['cadre_texte_2'] !== "")

                <div class="cadre-text">
                    <div class="text-uimm-blue-3">{!! $json['cadre_texte_2'] !!}</div>
                </div>

            @endif

        </div>
        
    @endif
    
    {{-- Boucle pour les images et les textes de la page version 3 --}}

    @for ($i = 3; $i < 7; $i++)

        @php
            $imageKey = 'image_source_' . $i;
            $textKey = 'cadre_texte_' . $i;
        @endphp

        @if (isset($json[$textKey]) && !empty($json[$textKey]))
        
            <div class="little-image-section">

                @if (isset($json[$imageKey]) && !empty($json[$imageKey]))

                    {{-- Affichage des images et du texte --}}

                    <img src="{{ $json[$imageKey] }}" />
                        
                @endif

                <div class="little-image-section-text">
                    {!! $json[$textKey] !!}
                </div>

            </div>
                
        @endif

    @endfor
    
</div>