@if (isset($data['link_object']['link_object']) && !empty($data['link_object']['link_object']))

    <div class="border-blue-3-duration">
        {{-- Affichage du titre de la synthèse des durées de la certification --}}

        <div class="duration-first-product-row">

            <div class="duration-container">

                <div class="duration-title-2">
                    <p class="duration-title-text-2 text-uimm-blue-3">Certification <strong>{{ isset($data['link_object']['link_object']['title']) ? $data['link_object']['link_object']['title'] : ""}}</strong></p>
                </div>
                
                <div class="hour-text-1">
                    <p class="hour-text text-uimm-blue-3">
                        {{ isset($duration['value']) ? $duration['value'] : '0' }}h
                    </p>
                </div>

            </div>

        </div>

        @if(isset($data['link_object']['link_object']['blocs']) && !empty($data['link_object']['link_object']['blocs']))

            @foreach ($data['link_object']['link_object']['blocs'] as $indexBlock => $block)

                {{-- Affichage du titre de la synthèse des durées des blocs de la certification --}}

                <div class="duration-second-product-row">

                    <div class="duration-container">

                        <div class="duration-title-2">
                            <p class="{{ $block['external_code'] ? 'duration-title-text-2-code' : 'duration-title-text-2' }} text-uimm-blue-3">
                                Bloc <strong>{{ isset($block['title']) ? $block['title'] : ""}}</strong>
                            </p>
                        </div>

                        {{-- Recupération des codes pour les blocs --}}
                        @if($block['external_code'] && isset($block['external_code']) && !empty($block['external_code']))
                            <div class="hour-text-1">
                                <p class="code-text text-uimm-blue-3">
                                    {{ $block['external_code'] }}
                                </p>
                            </div>
                        @endif

                        <div class="hour-text-1">
                            <p class="hour-text text-uimm-blue-3">
                                {{ isset($duration['blocks'][$indexBlock]['value']) ? $duration['blocks'][$indexBlock]['value'] : '0' }}h
                            </p>
                        </div>

                    </div>

                </div>

                @if (isset($block['competences']) && !empty($block['competences']))
                
                    @foreach ($block['competences'] as $indexSkill => $skill)

                        {{-- Affichage du titre de la synthèse des durées des compétences des blocs de la certification --}}

                        <div class="duration-third-product-row">

                            <div class="duration-container">

                                <div class="duration-title-3">
                                    <p class="{{ $skill['external_code'] ? 'duration-title-text-3-code' : 'duration-title-text-3' }} text-uimm-blue-3">
                                        Compétence <strong>{{ isset($skill['title']) ? $skill['title'] : ""}}</strong>
                                    </p>
                                </div>

                                {{-- Recupération des codes pour les skill --}}
                                @if($skill['external_code'] && isset($skill['external_code']) && !empty($skill['external_code']))
                                    <div class="hour-text-1">
                                        <p class="code-text text-uimm-blue-3">
                                            {{ $skill['external_code'] }}
                                        </p>
                                    </div>
                                @endif

                                <div class="hour-text-1">
                                    <p class="hour-text text-uimm-blue-3">
                                        {{ isset($duration['blocks'][$indexBlock]['skills'][$indexSkill]['value']) ? $duration['blocks'][$indexBlock]['skills'][$indexSkill]['value'] : '0' }}h
                                    </p>
                                </div>

                            </div>

                        </div>

                        @if (isset($skill['modules']) && !empty($skill['modules']))

                            @foreach ($skill['modules'] as $indexModule => $module)

                                @if(isset($module['is_visible']) && !empty($module['is_visible']))

                                {{-- Affichage du titre de la synthèse des durées des modules des compétences des blocs de la certification --}}

                                <div class="duration-section-text-1 bg-uimm-white">

                                    <div class="duration-container-text-1">

                                        <div class="duration-text-1">
                                            <p class="duration-text text-uimm-blue-3">{{ isset($module['title']) ? $module['title'] : ""}}</p>
                                        </div>

                                        <div class="hour-text-1">
                                            <p class="hour-text">{{ isset($duration['blocks'][$indexBlock]['skills'][$indexSkill]['modules'][$indexModule]['value']) ? str_replace('.', ',', $duration['blocks'][$indexBlock]['skills'][$indexSkill]['modules'][$indexModule]['value']) : '' }}h</p>
                                        </div>

                                    </div>

                                </div>

                                @endif

                            @endforeach

                        @endif

                    @endforeach

                @endif

            @endforeach
        
        @endif
    
    </div>

@endif