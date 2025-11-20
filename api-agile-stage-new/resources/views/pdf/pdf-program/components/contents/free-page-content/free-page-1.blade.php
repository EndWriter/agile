<div class="w-4-5 py-6">
    @php
        $img_height = 800
    @endphp
    {{-- Affichage du titre de la page --}}

    @if (isset($chapters['json']['page_title']) && $chapters['json']['page_title'] !== "")

        @php
            $img_height = $img_height - 50
        @endphp

        <div class="cadre bg-uimm-gray-1">
            <h2 id="{{ $chapters['json']['page_title'] }}" class="main-title">{!! $chapters['json']['page_title'] !!}</h2>
        </div>

    @endif

    <div class="type-1-container">

        {{-- Affichage du premier cadre de la page --}}

        @if ((isset($chapters['json']['cadre_title_1']) && $chapters['json']['cadre_title_1'] !== "") || isset($chapters['json']['cadre_texte_1']) && $chapters['json']['cadre_texte_1'] !== "")
            
            @php
                $img_height ="100%";
            @endphp

            <div class="cadre bg-uimm-blue-4">

                @if (isset($chapters['json']['cadre_title_1'])  && $chapters['json']['cadre_title_1'] !== "")
                    <p class="title"> {!! $chapters['json']['cadre_title_1'] !!} </p>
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

            @php
                $img_height ="100%";
            @endphp

            <div class="cadre bg-uimm-blue-3 mt-10">

                @if (isset($chapters['json']['cadre_title_2'])  && $chapters['json']['cadre_title_2'] !== "")
                    <p class="title"> {!! $chapters['json']['cadre_title_2']!!} </p>
                @endif

                @if (isset($chapters['json']['cadre_texte_2']) && $chapters['json']['cadre_texte_2'] !== "")

                    <div class="cadre-text">
                        <p>{!! $chapters['json']['cadre_texte_2'] !!}</p>
                    </div>

                @endif

            </div>

        @endif

    </div>

    @if (isset($chapters['json']['image_source']))

        @if ((isset($chapters['json']['cadre_title_1']) && $chapters['json']['cadre_title_1'] == "") && isset($chapters['json']['cadre_texte_1']) && $chapters['json']['cadre_texte_1'] == "")
            
            @if ((isset($chapters['json']['cadre_title_2']) && $chapters['json']['cadre_title_2'] == "") && isset($chapters['json']['cadre_texte_2']) && $chapters['json']['cadre_texte_2'] == "")
                
                @if ((isset($chapters['json']['cadre_title_3']) && $chapters['json']['cadre_title_3'] == "") && isset($chapters['json']['cadre_texte_3']) && $chapters['json']['cadre_texte_3'] == "")

                    {{-- Affichage de l'image de la page --}}
                    <div class="{{ ($img_height == 800 || $img_height == 750) ? 'image-section-page-1' : 'image-section' }}">
    
                        <img style="max-height:{{ $img_height }}px" src="{{ $chapters['json']['image_source'] }}" />
            
                        @if (isset($chapters['json']['legende_image_1']) && !empty($chapters['json']['legende_image_1']) || isset($chapters['json']['credit_image_1']) && !empty($chapters['json']['credit_image_1']))
            
                            <div class="credit-section">
            
                                @if (isset($chapters['json']['legende_image_1']) && !empty($chapters['json']['legende_image_1']))
                                    <p class="float-left">{!! $chapters['json']['legende_image_1'] !!}</p>
                                @endif
            
                                @if (isset($chapters['json']['credit_image_1']) && !empty($chapters['json']['credit_image_1']))
                                    <p class="float-right">{!! $chapters['json']['credit_image_1'] !!}</p>
                                @endif
                                
                            </div>  
            
                        @endif
            
                    </div>

                @else

                    <div class="image-section">

                        <img src="{{ $chapters['json']['image_source'] }}" />

                        @if (isset($chapters['json']['legende_image_1']) && !empty($chapters['json']['legende_image_1']) || isset($chapters['json']['credit_image_1']) && !empty($chapters['json']['credit_image_1']))

                            <div class="credit-section">

                                @if (isset($chapters['json']['legende_image_1']) && !empty($chapters['json']['legende_image_1']))
                                    <p class="float-left">{!! $chapters['json']['legende_image_1'] !!}</p>
                                @endif

                                @if (isset($chapters['json']['credit_image_1']) && !empty($chapters['json']['credit_image_1']))
                                    <p class="float-right">{!! $chapters['json']['credit_image_1'] !!}</p>
                                @endif
                                
                            </div>

                        @endif

                    </div>
                    
                @endif

            @else
                <div class="image-section">

                    <img src="{{ $chapters['json']['image_source'] }}" />

                    @if (isset($chapters['json']['legende_image_1']) && !empty($chapters['json']['legende_image_1']) || isset($chapters['json']['credit_image_1']) && !empty($chapters['json']['credit_image_1']))

                        <div class="credit-section">

                            @if (isset($chapters['json']['legende_image_1']) && !empty($chapters['json']['legende_image_1']))
                                <p class="float-left">{!! $chapters['json']['legende_image_1'] !!}</p>
                            @endif

                            @if (isset($chapters['json']['credit_image_1']) && !empty($chapters['json']['credit_image_1']))
                                <p class="float-right">{!! $chapters['json']['credit_image_1'] !!}</p>
                            @endif
                            
                        </div>

                    @endif

                </div>

            @endif

        @else

            <div class="image-section">

                <img src="{{ $chapters['json']['image_source'] }}" />

                @if (isset($chapters['json']['legende_image_1']) && !empty($chapters['json']['legende_image_1']) || isset($chapters['json']['credit_image_1']) && !empty($chapters['json']['credit_image_1']))

                    <div class="credit-section">

                        @if (isset($chapters['json']['legende_image_1']) && !empty($chapters['json']['legende_image_1']))
                            <p class="float-left">{!! $chapters['json']['legende_image_1'] !!}</p>
                        @endif

                        @if (isset($chapters['json']['credit_image_1']) && !empty($chapters['json']['credit_image_1']))
                            <p class="float-right">{!! $chapters['json']['credit_image_1'] !!}</p>
                        @endif
                        
                    </div>

                @endif

            </div>
            
        @endif

    @endif

    {{-- @if (isset($chapters['json']['image_source']))

        <div class="{{ ($img_height == 900 || $img_height == 850) ? 'image-section-page-1' : 'image-section' }}">

            <img style="max-height:{{ $img_height }}px" src="{{ $chapters['json']['image_source'] }}" />

            @if (isset($chapters['json']['legende_image_1']) && !empty($chapters['json']['legende_image_1']) || isset($chapters['json']['credit_image_1']) && !empty($chapters['json']['credit_image_1']))

                <div class="credit-section">

                    @if (isset($chapters['json']['legende_image_1']) && !empty($chapters['json']['legende_image_1']))
                        <p class="float-left">{!! $chapters['json']['legende_image_1'] !!}</p>
                    @endif

                    @if (isset($chapters['json']['credit_image_1']) && !empty($chapters['json']['credit_image_1']))
                        <p class="float-right">{!! $chapters['json']['credit_image_1'] !!}</p>
                    @endif
                    
                </div>  

            @endif

        </div>

    @endif --}}

    {{-- Affichage du troisième cadre de la page --}}

    @if ((isset($chapters['json']['cadre_title_3']) && $chapters['json']['cadre_title_3'] !== "") || isset($chapters['json']['cadre_texte_3']) && $chapters['json']['cadre_texte_3'] !== "")
    
        <div class="cadre-white">

            @if (isset($chapters['json']['cadre_title_3'])  && $chapters['json']['cadre_title_3'] !== "")
                <p class="title text-uimm-blue-3"> {!! $chapters['json']['cadre_title_3']!!} </p>
            @endif

            @if (isset($chapters['json']['cadre_texte_3']) && $chapters['json']['cadre_texte_3'] !== "")

                <div class="cadre-text text-uimm-blue-3">
                    <div class="text">{!! $chapters['json']['cadre_texte_3'] !!}</div>
                </div>

            @endif

        </div>

    @endif

</div>