<div class="w-4-5 py-6">

    {{-- Affichage du titre de la page --}}

    @if (isset($json['page_title']) && $json['page_title'] !== "")

        <div class="cadre bg-uimm-gray-1">
            <h2 id="{{ $json['page_title'] }}" class="main-title">{!! $json['page_title'] !!}</h2>
        </div>

    @endif

    <div class="cadre-row">

        {{-- Affichage du premier cadre de la page --}}

        @if ((isset($json['cadre_title_1']) && $json['cadre_title_1'] !== "") || isset($json['cadre_texte_1']) && $json['cadre_texte_1'] !== "")

            <div class="cadre-cell bg-uimm-blue-4 mt-10">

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

            <div class="cadre-cell bg-uimm-blue-3">
                
                @if (isset($json['cadre_title_2'])  && $json['cadre_title_2'] !== "")
                    <p class="title"> {!! $json['cadre_title_2']!!} </p>
                @endif

                @if (isset($json['cadre_texte_2']) && $json['cadre_texte_2'] !== "")

                    <div class="cadre-text">
                        <div class="">{!! $json['cadre_texte_2'] !!}</div>
                    </div>

                @endif

            </div>

        @endif

    </div>
    
    @if (isset($json['image_source']))

        {{-- Affichage de l'image de la page --}}

        <div class="image-section">

            <img src="{{ $json['image_source'] }}" />

            @if (isset($json['legende_image_1']))

                <div class="credit-section">
                    <p class="float-left">{!! $json['legende_image_1'] !!}</p>
                    <p class="float-right">{!! $json['credit_image_1'] !!}</p>
                </div>  

            @endif

        </div>

    @endif

    {{-- Affichage du troisième cadre de la page --}}

    @if ((isset($json['cadre_title_3']) && $json['cadre_title_3'] !== "") || isset($json['cadre_texte_3']) && $json['cadre_texte_3'] !== "")

        <div class="cadre-white">

            @if (isset($json['cadre_title_3'])  && $json['cadre_title_3'] !== "")
                <p class="title text-uimm-blue-3"> {!! $json['cadre_title_3']!!} </p>
            @endif

            @if (isset($json['cadre_texte_3']) && $json['cadre_texte_3'] !== "")
                <div class="cadre-text text-uimm-blue-3">
                    <div class="text-uimm-blue-3">{!! $json['cadre_texte_3'] !!}</div>
                </div>
            @endif

        </div>

    @endif

</div>