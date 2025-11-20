@if (isset($chapters['json']['link_object']['link_object']) && !empty($chapters['json']['link_object']['link_object']) && isset($chapters['json']['link_object']['link_object']['is_visible']) && !empty($chapters['json']['link_object']['link_object']['is_visible']) && $chapters['json']['link_object']['link_object']['is_visible'])

    @if (isset($chapters['json']['link_object']['link_object']['page_break']) && $chapters['json']['link_object']['link_object']['page_break'] == "true")
        <div class="page-break"></div>
    @endif

    @php
        $durationChap = null;
        
        foreach ($data['sections'] as $section) {
            foreach ($section['chapters'] as $chapter) {
                if ($chapter['type'] == "Duration summary") {
                    foreach ($chapter['json']['sections'] as $durationSection) {
                        foreach ($durationSection['chapters'] as $chapIndex => $chap) {
                            if ($chap['type'] == "skill" || $chap['type'] == "competence") {
                                $durationChap = $chap;
                                break 3;
                            }
                        }
                    }
                }
            }
        }
    @endphp

    <div class="border-blue-3">

        <div class="formation-cadre-section-1">

            <div class="formation-title-1">
                <h2 id="{{ $chapters['title'] ?? '' }}" class="product-title-text-1">{{ $chapters['title'] ?? '' }}</h2>
            </div>

            <div class="hour-product-1">
                <p class="hour-formation-text-1 text-uimm-blue-3">{{ isset($chapters['hours_duration']) ? str_replace('.', ',', $chapters['hours_duration']) : '0' }}h</p>
            </div>

        </div>


        {{-- Affichage du cadre pour le titre --}}

        <div class="duration-section bg-uimm-white border-blue-3 text-uimm-blue-3">

            <div class="duration-container">

                <p class="duration-title-text text-uimm-blue-3">
                    Compétence
                    <strong>
                        {{ $chapters['json']['link_object']['link_object']['title'] ?? '' }}
                    </strong>
                </p>

                @if(isset($chapters['json']['link_object']['link_object']["external_code"]) && !empty(isset($chapters['json']['link_object']['link_object']["external_code"])))
                    <div class="hour-text-1">
                        <p class="code-text text-uimm-blue-3">
                            {{ isset($chapters['json']['link_object']['link_object']["external_code"]) ? $chapters['json']['link_object']['link_object']["external_code"] : ""}}
                        </p>
                    </div>
                @endif

                <div class="hour-text-1">
                    <p class="hour-text text-uimm-blue-3">
                        @php
                            $skillDuration = '0';
                            if ($durationChap && isset($durationChap['json']['value'])) {
                                $skillDuration = $durationChap['json']['value'];
                            } elseif ($durationChap && isset($durationChap['value'])) {
                                $skillDuration = $durationChap['value'];
                            } elseif (isset($chapters['json']['duration'])) {
                                $skillDuration = $chapters['json']['duration'];
                            }
                        @endphp
                        {{ $skillDuration }}h
                    </p>
                </div>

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

        @if (isset($chapters['json']['link_object']['link_object']['modules']) && !empty($chapters['json']['link_object']['link_object']['modules']))

            {{-- Boucle pour le contenu des modules dans la compétence --}}

            @foreach ($chapters['json']['link_object']['link_object']['modules'] as $indexModule => $module)

                @if (isset($module['is_visible']) && $module['is_visible'])

                    @if (isset($module['page_break']) && $module['page_break'] == "true")
                        <div class="page-break"></div>
                    @endif
                    
                    {{-- Affichage des cadres pour le contenu des modules --}}

                    @include('pdf.pdf-program.global-pdf-program-components.module-cadre')
                
                @endif
                
            @endforeach

        @endif

    </div>

@endif