@if (isset($chapters) && !empty($chapters) && isset($chapters['is_visible']) && !empty($chapters['is_visible']) && $chapters['is_visible'])
    @php
        $certificationCodes = [];
        
        foreach ($data['sections'] as $section) {
            foreach ($section['chapters'] as $chapter) {
                if($chapter['type'] == "Product description") {
                    if (strtolower($chapter['json']['link_object']['type']) === 'certification') {
                        $certificationCodes[$chapter['id']] = $chapter['json']['link_object']['link_object'];
                    }
                }
            }
        }

        $durationForm = $duration['sections'][$indexSections]['chapters'][$indexChapters];

    @endphp

    <div class="border-blue-3-duration">

        <div class="duration-first-product-row">

            <div class="duration-container">

                <div class="duration-text-1 text-uimm-blue-3">
                    Certification <strong>{{ isset($chapters['name']) ? $chapters['name'] : ""}}</strong>
                </div>
                <div class="hour-text-1">
                    <p class="hour-text text-uimm-blue-3">
                        {{ isset($durationForm['value']) ? $durationForm['value'] : '0' }}h
                    </p>
                </div>

            </div>

        </div>
        @if (isset($chapters['blocks']) && !empty($chapters['blocks']))
            @foreach ($chapters['blocks'] as $indexBlock => $block)
                @if(isset($block['is_visible']) && !empty($block['is_visible']))
                    @php
                        $currentCode = null;
                        if (isset($block['certification_id']) && isset($certificationCodes[$block['certification_id']])) {
                            $currentCode = $certificationCodes[$block['certification_id']];
                        } else {
                            $currentCode = !empty($certificationCodes) ? reset($certificationCodes) : null;
                        }
                    @endphp

                    <div class="duration-second-product-row">

                        <div class="duration-container">

                            <div class="{{ isset($currentCode['blocs'][$indexBlock]['external_code']) ? 'duration-text-1-code' : 'duration-text-1' }} text-uimm-blue-3">
                                Bloc <strong>{{ isset($block['name']) ? $block['name'] : ""}}</strong>
                            </div>
                            @if(isset($currentCode) && isset($currentCode['blocs'][$indexBlock]['external_code']) && !empty($currentCode['blocs'][$indexBlock]['external_code']))
                                <div class="hour-text-1">
                                    <p class="code-text text-uimm-blue-3">
                                        {{ $currentCode['blocs'][$indexBlock]['external_code'] }}
                                    </p>
                                </div>
                            @endif
                            
                            <div class="hour-text-1">
                                <p class="hour-text text-uimm-blue-3">
                                    {{ isset($durationForm['blocks'][$indexBlock]['value']) ? $durationForm['blocks'][$indexBlock]['value'] : '0' }}h
                                </p>
                            </div>

                        </div>

                    </div>

                    @if (isset($block['skills']) && !empty($block['skills']))
                        @foreach ($block['skills'] as $indexSkill => $skill)

                            @if(isset($skill['is_visible']) && !empty($skill['is_visible']))
                                
                                <div class="duration-third-product-row">

                                    <div class="duration-container">
                                        
                                        <div class="{{ isset($currentCode['blocs'][$indexBlock]['competences'][$indexSkill]['external_code']) ? 'duration-text-1-code' : 'duration-text-1' }} text-uimm-blue-3">
                                            Compétence <strong>{{ isset($skill['name']) ? $skill['name'] : ""}}</strong>
                                        </div>
                                        @if(isset($currentCode) && isset($currentCode['blocs'][$indexBlock]['competences'][$indexSkill]['external_code']) && !empty($currentCode['blocs'][$indexBlock]['competences'][$indexSkill]['external_code']))
                                            <div class="hour-text-1">
                                                <p class="code-text text-uimm-blue-3">
                                                    {{ $currentCode['blocs'][$indexBlock]['competences'][$indexSkill]['external_code'] }}
                                                </p>
                                            </div>
                                        @endif
                                        
                                        <div class="hour-text-1">
                                            <p class="hour-text text-uimm-blue-3">
                                                {{ isset($durationForm['blocks'][$indexBlock]['skills'][$indexSkill]['value']) ? $durationForm['blocks'][$indexBlock]['skills'][$indexSkill]['value'] : '0' }}h
                                            </p>
                                        </div>
                                            
                                    </div>

                                </div>

                                @if (isset($skill['modules']) && !empty($skill['modules']))
                                    @foreach ($skill['modules'] as $indexModule => $module)
                                        @if(isset($module['is_visible']) && !empty($module['is_visible']))
                                            <div class="duration-section-text-1 bg-uimm-white">
                                                <div class="duration-container-text-1">
                                                    <div class="duration-text-1">
                                                        <p class="duration-text text-uimm-blue-3">{{ isset($module['name']) ? $module['name'] : ""}}</p>
                                                    </div>
                                                    <div class="hour-text-1">
                                                        <p class="hour-text">
                                                            {{ isset($durationForm['blocks'][$indexBlock]['skills'][$indexSkill]['modules'][$indexModule]['value']) ? str_replace('.', ',', $durationForm['blocks'][$indexBlock]['skills'][$indexSkill]['modules'][$indexModule]['value']) : '' }}h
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
                @endif
            @endforeach
        @endif
    </div>
@endif