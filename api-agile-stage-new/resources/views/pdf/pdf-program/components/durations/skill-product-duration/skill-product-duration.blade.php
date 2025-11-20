@if (isset($chapter) && !empty($chapter) && isset($chapter['is_visible']) && $chapter['is_visible'])
    @php
        $skillCodes = [];
        
        foreach ($data['sections'] as $section) {
            foreach ($section['chapters'] as $chapter) {
                if($chapter['type'] == "Product description") {
                    if (strtolower($chapter['json']['link_object']['type']) === 'skill') {
                        $skillCodes[$chapter['id']] = $chapter['json']['link_object']['link_object'];
                    }
                }
            }
        }

        $durationForm = $duration['sections'][$indexSections]['chapters'][$indexChapters];

    @endphp
    <div class="border-blue-3-duration">
        @php
            $currentCode = null;
            if (isset($block['certification_id']) && isset($skillCodes[$block['certification_id']])) {
                $currentCode = $skillCodes[$block['certification_id']];
            } else {
                $currentCode = !empty($skillCodes) ? reset($skillCodes) : null;
            }
        @endphp

        {{-- Affichage du titre de la synthèses de durées du blocs --}}

        <div class="duration-first-product-row">

            <div class="duration-container">

                <div class="{{ isset($currentCode['external_code']) ? 'duration-text-1-code' : 'duration-text-1' }} text-uimm-blue-3">
                    Compétence <strong>{{ isset($chapters['name']) ? $chapters['name'] : ""}}</strong>
                </div>
                @if(isset($currentCode) && isset($currentCode['external_code']) && !empty($currentCode['external_code']))
                    <div class="hour-text-1">
                        <p class="code-text text-uimm-blue-3">
                            {{ $currentCode['external_code'] }}
                        </p>
                    </div>
                @endif

                <div class="hour-text-1">
                    <p class="hour-text text-uimm-blue-3">
                        {{ isset($durationForm['value']) ? $durationForm['value'] : '0' }}h
                    </p>
                </div>

            </div>

        </div>

        @if (isset($chapters['modules']) && !empty($chapters['modules']))

            @foreach ($chapters['modules'] as $indexModule => $module)

                @if(isset($module['is_visible']) && $module['is_visible'])
                
                    {{-- Affichage du titre de la synthèse des durées des compétences du bloc --}}
                
                    <div class="duration-section-text-1 bg-uimm-white">

                        <div class="duration-container-text-1">

                            <div class="duration-text-1">
                                <p class="duration-text text-uimm-blue-3">{{ isset($module['name']) ? $module['name'] : ""}}</p>
                            </div>

                            <div class="hour-text-1">
                                <p class="hour-text">
                                    {{ isset($durationForm['modules'][$indexModule]['value']) ? str_replace('.', ',', $durationForm['modules'][$indexModule]['value']) : '' }}h
                                </p>
                            </div>
                            

                        </div>

                    </div>

                @endif

            @endforeach

        @endif

    </div>

@endif