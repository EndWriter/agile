<div class="w-4-5 py-6">

    {{-- Affichage du titre de la page --}}

    @if (isset($chapters['json']['page_title']) && $chapters['json']['page_title'] !== "")

        <div class="cadre bg-uimm-gray-1">
            <h2 id="{{ $chapters['json']['page_title'] }}" class="main-title">{!! $chapters['json']['page_title'] !!}</h2>
        </div>

    @endif

    {{-- Affichage du premier cadre de la page --}}

    @if ((isset($chapters['json']['cadre_title_1']) && $chapters['json']['cadre_title_1'] !== "") || isset($chapters['json']['cadre_texte_1']) && $chapters['json']['cadre_texte_1'] !== "")

        <div class="cadre bg-uimm-blue-4">

            @if (isset($chapters['json']['cadre_title_1'])  && $chapters['json']['cadre_title_1'] !== "")
                <p class="title"> {!! $chapters['json']['cadre_title_1']!!} </p>
            @endif

            @if (isset($chapters['json']['cadre_texte_1']) && $chapters['json']['cadre_texte_1'] !== "")

                <div class="cadre-text">
                    <p>{!! $chapters['json']['cadre_texte_1'] !!}</p>
                </div>

            @endif

        </div>

    @endif

    {{-- Affichage du second cadre de la page --}}

    @if ((isset($chapters['json']['cadre_title_2']) && $chapters['json']['cadre_title_2'] !== "") || isset($chapters['json']['cadre_texte_2']) && $chapters['json']['cadre_texte_2'] !== "")

        <div class="cadre-white">

            @if (isset($chapters['json']['cadre_title_2'])  && $chapters['json']['cadre_title_2'] !== "")
                <p class="title text-uimm-blue-3"> {!! $chapters['json']['cadre_title_2']!!} </p>
            @endif

            @if (isset($chapters['json']['cadre_texte_2']) && $chapters['json']['cadre_texte_2'] !== "")

                <div class="cadre-text">
                    <div class="text-uimm-blue-3">{!! $chapters['json']['cadre_texte_2'] !!}</div>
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

        @if (isset($chapters['json'][$textKey]) && !empty($chapters['json'][$textKey]))
        
            <div class="little-image-section">

                @if (isset($chapters['json'][$imageKey]) && !empty($chapters['json'][$imageKey]))

                    {{-- Affichage des images et du texte --}}

                    <img src="{{ $chapters['json'][$imageKey] }}" />
                        
                @endif

                <div class="little-image-section-text">
                    {!! $chapters['json'][$textKey] !!}
                </div>

            </div>
                
        @endif

    @endfor
    
</div>