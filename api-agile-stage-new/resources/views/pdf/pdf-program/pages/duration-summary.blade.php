@if(isset($chapters['json']) && !empty($chapters['json']))

    {{-- Affichage du titre avec la durée totale --}}
        
    <div class="duration-section bg-uimm-blue-3">

        <div class="duration-container">

            <div class="duration-title">
                <h1 id="Synthèse des durées" class="duration-title-text text-uimm-white bold">Synthèse des durées</h1>
            </div>

            {{-- <div class="second-duration">
                <p class="second-duration-text">{{ isset($chapters['json']['value']) ? str_replace('.', ',', $chapters['json']['value']) : '' }} heures</p>
            </div> --}}

        </div>

    </div>

    @foreach ($chapters['json']['sections'] as $indexSections => $section)

        {{-- Affichage de la page de la synthèse des durées --}}
        
        @if (isset($section['name']) && !empty($section['name']))
            
            {{-- Affichage des titres des sections --}}

            @if($section["name"] !== "Pages de garde" && !empty($section["chapters"]))

                <div class="duration-section-main-title bg-uimm-blue-3">

                    <div class="duration-container-2">

                        <div class="duration-title-2">
                            <p class="duration-title-text-2 text-uimm-white bold">{!! $section["name"] !!}</p>
                        </div>

                        <div class="hour-formation-3">
                            <p class="hour-formation-text-1 text-uimm-white">{{ isset($duration['sections'][$indexSections]["value"]) ? str_replace('.', ',', $duration['sections'][$indexSections]["value"]) : '0' }}h</p>
                        </div>

                    </div>

                </div>

            @endif

            @foreach ($section['chapters'] as $indexChapters => $chapters)

                @if (isset($chapters) && !empty($chapters))

                    @if (strtolower($chapters['type'] === 'certification'))

                        {{-- Affichage des synthèses de durées des certification --}}

                        @include('pdf.pdf-program.components.durations.certification-product-duration.certification-product-duration')

                    @elseif (strtolower($chapters['type'] === 'block'))

                        {{-- Affichage des synthèses de durées des blocs --}}

                        @include('pdf.pdf-program.components.durations.block-product-duration.block-product-duration')

                    @elseif (strtolower($chapters['type'] === 'skill'))

                        {{-- Affichage des synthèses de durées des compétences --}}

                        @include('pdf.pdf-program.components.durations.skill-product-duration.skill-product-duration')

                    @elseif (strtolower($chapters['type'] === 'module'))

                        {{-- Affichage des synthèses de durées des modules --}}

                        @include('pdf.pdf-program.components.durations.module-product-duration.module-product-duration')

                    @elseif (strtolower($chapters['type'] === 'stage'))

                        {{-- Affichage des synthèses de durées des stages --}}

                        @include('pdf.pdf-program.components.durations.stage-duration.stage-duration')

                    @endif

                @endif
                
            @endforeach

            {{-- @elseif ($section['name'] == "Evaluation préformative" || $section['name'] == "Remise à niveau")
                @if(isset($section['chapter']) && !empty($section['chapter']))
                    <div class="duration-section-2 bg-uimm-white">
                        <div class="duration-container-2">
                            <div class="duration-title-2">
                                <p class="duration-title-text-2 text-uimm-white"><strong>Préparation de la formation</strong></p>
                            </div>
                        </div>
                    </div>
                    @foreach ($section['chapters'] as $chapters)
                        <div class="duration-section-text-1 bg-uimm-white">
                            <div class="duration-container-text-1">
                                <div class="duration-text-1">
                                    <p class="duration-text text-uimm-blue-3">{{ $chapters['name'] }}</p>
                                </div>
                                <div class="hour-text-1">
                                    <p class="hour-text">12h</p>
                                </div>
                            </div>
                        </div>
                    @endforeach
                @endif
            @elseif ($section['name'] == "Compléments")
                @if(isset($section['chapters']) && !empty($section['chapters']))
                    <div class="duration-section-2 bg-uimm-white">
                        <div class="duration-container-2">
                            <div class="duration-title-2">
                                <p class="duration-title-text-2 text-uimm-white"><strong>Compléments</strong></p>
                            </div>
                        </div>
                    </div>
                    @foreach ($section['chapters'] as $chapters)
                        <div class="duration-section-text-1 bg-uimm-white">
                            <div class="duration-container-text-1">
                                <div class="duration-text-1">
                                    <p class="duration-text text-uimm-blue-3">{{ $chapters['name'] }}</p>
                                </div>
                                <div class="hour-text-1">
                                    <p class="hour-text">12h</p>
                                </div>
                            </div>
                        </div>
                    @endforeach
                @endif --}}
                
        @endif

    @endforeach

@endif