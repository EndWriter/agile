@if (isset($data['link_object']['link_object']) && !empty($data['link_object']['link_object']))

    <div class="border-blue-3-duration">
        
        {{-- Affichage du titre de la synthèses de durées du blocs --}}

        <div class="duration-first-product-row">

            <div class="duration-container">

                <div class="duration-title-2">
                    <p class="{{ $data['link_object']['link_object']['external_code'] ? 'duration-title-text-2-code' : 'duration-title-text-2' }} text-uimm-blue-3">
                        Compétence <strong>{{ isset($data['link_object']['link_object']['title']) ? $data['link_object']['link_object']['title'] : ""}}</strong>
                    </p>
                </div>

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

        @if (isset($data['link_object']['link_object']['modules']) && !empty($data['link_object']['link_object']['modules']))

            @foreach ($data['link_object']['link_object']['modules'] as $indexModule => $module)

                @if(isset($module['is_visible']) && $module['is_visible'])
                
                    {{-- Affichage du titre de la synthèse des durées des compétences du bloc --}}
                
                    <div class="duration-section-text-1 bg-uimm-white">

                        <div class="duration-container-text-1">

                            <div class="duration-text-1">
                                <p class="duration-text text-uimm-blue-3">{{ isset($module['title']) ? $module['title'] : ""}}</p>
                            </div>

                            <div class="hour-text-1">
                                <p class="hour-text">{{ isset($duration['modules'][$indexModule]['value']) ? str_replace('.', ',', $duration['modules'][$indexModule]['value']) : '' }}h</p>
                            </div>

                        </div>

                    </div>

                @endif

            @endforeach

        @endif

    </div>

@endif