@if (isset($chapters['json']['link_object']['link_object']) && !empty($chapters['json']['link_object']['link_object']) && isset($chapters['json']['link_object']['link_object']['is_visible']) && !empty($chapters['json']['link_object']['link_object']['is_visible']) && $chapters['json']['link_object']['link_object']['is_visible'])

    @if (isset($chapters['json']['link_object']['link_object']['page_break']) && $chapters['json']['link_object']['link_object']['page_break'] == "true")
        <div class="page-break"></div>
    @endif

   
    
    <div class="border-blue-3">
        
        {{-- Affichage du cadre pour le titre --}}
        
        <div class="formation-cadre-section-1 ">

            <div class="formation-title-1">
                <h2 id="{{ $chapters['title'] ?? '' }}" class="product-title-text-1">{{ $chapters['title'] ?? '' }}</h2>
            </div>

            <div class="hour-product-1">
                <p class="hour-formation-text-1 text-uimm-blue-3">{{ isset($chapters['hours_duration']) ? str_replace('.', ',', $chapters['hours_duration']) : '0' }}h</p>
            </div>

        </div>

        {{-- Affichage du cadre "En pratique" --}}

        <div class="cadre bg-uimm-blue-3 cadre-container">
            <div class="pratique_title_container">
                <p class="title_pratique">En pratique</p>
            </div>
        </div>

        {{-- Affichage des différents cadres pour le contenu du produit --}}

        @include('pdf.pdf-program.global-pdf-program-components.product-content-cadre')

        @if (isset($chapters['json']['link_object']['link_object']['blocs']) && !empty($chapters['json']['link_object']['link_object']['blocs']))
        
            {{-- Boucle pour le contenu des blocs dans la certification --}}

            @foreach ($chapters['json']['link_object']['link_object']['blocs'] as $indexBlock => $block)

                @if (isset($block['page_break']) && $block['page_break'] == "true")
                    <div class="page-break"></div>
                @endif

                {{-- Affichage des titres pour les blocs --}}
                <div class="duration-section bg-uimm-white border-blue-3 text-uimm-blue-3 ml-30">

                    <div class="duration-container">

                        <div class="duration-title">
                            <p class="duration-title-text text-uimm-blue-3">
                                Bloc <strong>{{ $block['title'] ?? '' }}</strong>
                            </p>
                        </div>
                        @if(isset($block["external_code"]) && !empty(isset($block["external_code"])))
                            <div class="hour-text-1">
                                <p class="code-text text-uimm-blue-3">
                                    {{ isset($block["external_code"]) ? $block["external_code"] : ""}}
                                </p>
                            </div>
                        @endif

                        <div class="hour-text-1">
                            <p class="hour-text text-uimm-blue-3">
                                {{ isset($block["hours_duration"]) ? $block["hours_duration"] : "0"}}h
                            </p>
                        </div>

                    </div>

                </div>

                @if (isset($block['competences']) && !empty($block['competences']))
                    
                    {{-- Boucle pour le contenu des compétences dans la certification --}}

                    @foreach ($block['competences'] as $indexSkill => $skill)

                        @if (isset($skill['is_visible']) && $skill['is_visible']) 

                            @if (isset($skill['page_break']) && $skill['page_break'] == "true")
                                <div class="page-break"></div>
                            @endif
                            
                            {{-- Affichage des titres pour les compétences --}}

                            <div class="duration-section bg-uimm-white border-uimm-blue-3 ml-40">
                                <div class="duration-container">

                                    <div class="duration-title">
                                        <p class="duration-title-text text-uimm-blue-3">
                                            Compétence <strong>{{ $skill['title'] ?? '' }}</strong>
                                        </p>
                                    </div>
                                    @if(isset($skill["external_code"]) && !empty(isset($skill["external_code"])))
                                        <div class="hour-text-1">
                                            <p class="code-text text-uimm-blue-3">
                                                {{ isset($skill["external_code"]) ? $skill["external_code"] : ""}}
                                            </p>
                                        </div>
                                    @endif
                                    <div class="hour-text-1">
                                        <p class="hour-text text-uimm-blue-3">
                                            {{ isset($skill["hours_duration"]) ? $skill["hours_duration"] : "0"}}h
                                        </p>
                                    </div>

                                </div>
                            </div>
                            
                            @if (isset($skill['modules']) && !empty($skill['modules']))
                            
                                {{-- Boucle pour le contenu des modules dans la certification --}}
                                
                                @foreach ($skill['modules'] as $indexModule => $module)
                                
                                    @if (isset($module['is_visible']) && $module['is_visible'])
                                        
                                        @if (isset($module['page_break']) && $module['page_break'] == "true")
                                            <div class="page-break"></div>
                                        @endif

                                        {{-- Affichage des cadres pour le contenu des modules --}}
                                        
                                        @include('pdf.pdf-program.global-pdf-program-components.module-cadre')
                                    
                                    @endif
                                
                                @endforeach
                            
                            @endif

                        @endif

                    @endforeach

                @endif
        
            @endforeach

        @endif

    </div>

@endif