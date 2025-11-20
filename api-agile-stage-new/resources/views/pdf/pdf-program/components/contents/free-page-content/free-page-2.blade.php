<div class="w-4-5 py-6">

    {{-- Affichage du titre de la page --}}

    @if (isset($chapters['json']['page_title']) && $chapters['json']['page_title'] !== "")

        <div class="cadre bg-uimm-gray-1">
            <h2 id="{{ $chapters['json']['page_title'] }}" class="main-title">{!! $chapters['json']['page_title'] !!}</h2>
        </div>

    @endif

    <div class="cadre-row">

        {{-- Affichage du premier cadre de la page --}}

        @if ((isset($chapters['json']['cadre_title_1']) && $chapters['json']['cadre_title_1'] !== "") || isset($chapters['json']['cadre_texte_1']) && $chapters['json']['cadre_texte_1'] !== "")

            <div class="cadre-cell bg-uimm-blue-4">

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

            <div class="cadre-cell bg-uimm-blue-3">
                
                @if (isset($chapters['json']['cadre_title_2'])  && $chapters['json']['cadre_title_2'] !== "")
                    <p class="title"> {!! $chapters['json']['cadre_title_2']!!} </p>
                @endif

                @if (isset($chapters['json']['cadre_texte_2']) && $chapters['json']['cadre_texte_2'] !== "")

                    <div class="cadre-text">
                        <div class="">{!! $chapters['json']['cadre_texte_2'] !!}</div>
                    </div>

                @endif

            </div>

        @endif

    </div>
    
    @if (isset($chapters['json']['image_source']))

        {{-- Affichage de l'image de la page --}}

        <div class="image-section">

            <img src="{{ $chapters['json']['image_source'] }}" />

            @if (isset($chapters['json']['legende_image_1']))

                <div class="credit-section">
                    <p class="float-left">{!! $chapters['json']['legende_image_1'] !!}</p>
                    <p class="float-right">{!! $chapters['json']['credit_image_1'] !!}</p>
                </div>  

            @endif

        </div>

    @endif

    {{-- Affichage du troisième cadre de la page --}}

    @if ((isset($chapters['json']['cadre_title_3']) && $chapters['json']['cadre_title_3'] !== "") || isset($chapters['json']['cadre_texte_3']) && $chapters['json']['cadre_texte_3'] !== "")

        <div class="cadre-white">

            @if (isset($chapters['json']['cadre_title_3'])  && $chapters['json']['cadre_title_3'] !== "")
                <p class="title text-uimm-blue-3"> {!! $chapters['json']['cadre_title_3']!!} </p>
            @endif

            @if (isset($chapters['json']['cadre_texte_3']) && $chapters['json']['cadre_texte_3'] !== "")
                <div class="cadre-text text-uimm-blue-3">
                    <div class="text-uimm-blue-3">{!! $chapters['json']['cadre_texte_3'] !!}</div>
                </div>
            @endif

        </div>

    @endif

</div>