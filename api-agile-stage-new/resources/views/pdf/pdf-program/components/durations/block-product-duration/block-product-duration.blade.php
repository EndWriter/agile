@if (isset($chapters) && !empty($chapters) && isset($chapters['is_visible']) && !empty($chapters['is_visible']) && $chapters['is_visible'])
    @php
        $blockCodes = [];
        
        foreach ($data['sections'] as $section) {
            foreach ($section['chapters'] as $chapter) {
                if($chapter['type'] == "Product description") {
                    if (strtolower($chapter['json']['link_object']['type']) === 'block') {
                        $blockCodes[$chapter['id']] = $chapter['json']['link_object']['link_object'];
                    }
                }
            }
        }
        
        $durationForm = $duration['sections'][$indexSections]['chapters'][$indexChapters];

    @endphp

    <div class="border-blue-3-duration">

        {{-- Affichage du titre de la synthèses de durées du blocs --}}

        <div class="duration-first-product-row">
            @php
                $currentCode = null;
                if (isset($block['certification_id']) && isset($blockCodes[$block['certification_id']])) {
                    $currentCode = $blockCodes[$block['certification_id']];
                } else {
                    $currentCode = !empty($blockCodes) ? reset($blockCodes) : null;
                }
            @endphp

            <div class="duration-container">

                <div class="{{ isset($currentCode['external_code']) ? 'duration-text-1-code' : 'duration-text-1' }} text-uimm-blue-3">
                    Bloc <strong>{{ isset($chapters['name']) ? $chapters['name'] : ""}}</strong>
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

        @if (isset($chapters['skills']) && !empty($chapters['skills']))

            @foreach ($chapters['skills'] as $indexSkill => $skill)

                @if(isset($skill['is_visible']) && !empty($skill['is_visible']) && $skill['is_visible'])    

                    {{-- Affichage du titre de la synthèse des durées des compétences du bloc --}}

                    <div class="duration-second-product-row">

                        <div class="duration-container">
        
                            <div class="{{ isset($currentCode['competences'][$indexSkill]['external_code']) ? 'duration-text-1-code' : 'duration-text-1' }} text-uimm-blue-3">
                                Compétence <strong>{{ isset($skill['name']) ? $skill['name'] : ""}}</strong>
                            </div>

                            @if($currentCode && isset($currentCode['competences'][$indexSkill]['external_code']) && !empty($currentCode['competences'][$indexSkill]['external_code']))
                                <div class="hour-text-1">
                                    <p class="code-text text-uimm-blue-3">
                                        {{ $currentCode['competences'][$indexSkill]['external_code'] }}
                                    </p>
                                </div>
                            @endif
        
                            <div class="hour-text-1">
                                <p class="hour-text text-uimm-blue-3">
                                    {{ isset($durationForm['skills'][$indexSkill]['value']) ? $durationForm['skills'][$indexSkill]['value'] : '0' }}h
                                </p>
                            </div>

                        </div>
            
                    </div>

                    @if (isset($skill['modules']) && !empty($skill['modules']) && $skill['modules'])

                        @foreach ($skill['modules'] as $indexModule => $module)

                            @if(isset($module['is_visible']) && !empty($module['is_visible']) && $module['is_visible'])

                                {{-- Affichage du titre de la synthèse des durées des modules des compétences du bloc --}}

                                <div class="duration-section-text-1 bg-uimm-white">

                                    <div class="duration-container">

                                        <div class="duration-text-1">
                                            <p class="duration-text text-uimm-blue-3">{{ isset($module['name']) ? $module['name'] : ""}}</p>
                                        </div>

                                        <div class="hour-text-1">
                                            <p class="hour-text">
                                                {{ isset($durationForm['skills'][$indexSkill]['modules'][$indexModule]['value']) ? str_replace('.', ',', $durationForm['skills'][$indexSkill]['modules'][$indexModule]['value']) : '' }}h
                                            </p>
                                        </div>
                                        

                                    </div>

                                </div>

                            @endif

                        @endforeach

                    @endif

                @endif

            @endforeach

        @endif
    </div>
    

@endif