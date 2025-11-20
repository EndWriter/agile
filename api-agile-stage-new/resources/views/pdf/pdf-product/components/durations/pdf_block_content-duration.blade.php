@if (isset($data['link_object']['link_object']) && !empty($data['link_object']['link_object']))

    <div class="border-blue-3-duration">

        {{-- Affichage du titre de la synthèses de durées du blocs --}}

        <div class="duration-first-product-row">

            <div class="duration-container">

                <div class="duration-title-2">
                    <p class="{{ $data['link_object']['link_object']['external_code'] ? 'duration-title-text-2-code' : 'duration-title-text-2' }} text-uimm-blue-3">
                        Bloc <strong>{{ isset($data['link_object']['link_object']['title']) ? $data['link_object']['link_object']['title'] : "" }}</strong>
                    </p>
                </div>

                {{-- Recupération des codes pour les blocs --}}
                @if($data['link_object']['link_object']['external_code'] && isset($data['link_object']['link_object']['external_code']) && !empty($data['link_object']['link_object']['external_code']))
                    <div class="hour-text-1">
                        <p class="code-text text-uimm-blue-3">
                            {{ $data['link_object']['link_object']['external_code'] }}
                        </p>
                    </div>
                @endif

                <div class="hour-text-1">
                    <p class="hour-text text-uimm-blue-3">
                        {{ isset($duration['value']) ? $duration['value'] : '0' }}h
                    </p>
                </div>

            </div>

        </div>

        @if (isset($data['link_object']['link_object']['competences']) && !empty($data['link_object']['link_object']['competences']))

            @foreach ($data['link_object']['link_object']['competences'] as $indexSkill => $skill)

                {{-- Affichage du titre de la synthèse des durées des compétences du bloc --}}

                <div class="duration-second-product-row">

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
                                {{ isset($duration['skills'][$indexSkill]['value']) ? $duration['skills'][$indexSkill]['value'] : '0' }}h
                            </p>
                        </div>

                    </div>

                </div>

                @if (isset($skill['modules']) && !empty($skill['modules']) && $skill['modules'])

                    @foreach ($skill['modules'] as $indexModule => $module)

                        @if(isset($module['is_visible']) && !empty($module['is_visible']) && $module['is_visible'])

                            {{-- Affichage du titre de la synthèse des durées des modules des compétences du bloc --}}

                            <div class="duration-section-text-1 bg-uimm-white">

                                <div class="duration-container-text-1">

                                    <div class="duration-text-1">
                                        <p class="duration-text text-uimm-blue-3">{{ isset($module['title']) ? $module['title'] : ""}}</p>
                                    </div>

                                    <div class="hour-text-1">
                                        <p class="hour-text">{{ isset($duration['skills'][$indexSkill]['modules'][$indexModule]['value']) ? str_replace('.', ',', $duration['skills'][$indexSkill]['modules'][$indexModule]['value']) : '' }}h</p>
                                    </div>

                                </div>

                            </div>

                        @endif

                    @endforeach

                @endif


            @endforeach

        @endif
    </div>
    

@endif