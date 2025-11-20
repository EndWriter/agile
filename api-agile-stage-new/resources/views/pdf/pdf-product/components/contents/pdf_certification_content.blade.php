@if (isset($data['link_object']['link_object']) && !empty($data['link_object']['link_object']))

    <div class="duration-section bg-uimm-white border-blue-3 text-uimm-blue-3">

        <div class="duration-container">

            <div class="duration-title">
                <p class="duration-title-text ">Certification <strong>{{ $data['link_object']['link_object']['title'] }}</strong></p>
            </div>

            <div class="hour-formation-2">
                <p class="hour-formation-text-1 text-uimm-blue-3">{{ isset($data['link_object']['link_object']['hours_duration']) ? str_replace('.', ',', $data['link_object']['link_object']['hours_duration']) : '0' }}h</p>
            </div>

        </div>

    </div>

    @if(isset($data['link_object']['link_object']['blocs']) && !empty($data['link_object']['link_object']['blocs']))

        @foreach ($data['link_object']['link_object']['blocs'] as $blockIndex => $block)

            <div class="duration-section bg-uimm-white border-blue-3 text-uimm-blue-3 ml-30 {{ ($blockIndex != 0) && (!empty($block['competences'])) ? 'page-break' : 'auto-break' }}">

                <div class="duration-container">

                    <div class="duration-title">
                        <p class="duration-title-text">Bloc <strong>{{ $block['title'] }}</strong></p>
                    </div>

                    <div class="hour-formation-2">
                        <p class="hour-formation-text-1 text-uimm-blue-3">{{ isset($block['hours_duration']) ? str_replace('.', ',', $block['hours_duration']) : '0' }}h</p>
                    </div>

                </div>

            </div>

            @if (isset($block['competences']))

                @foreach ($block['competences'] as $skillIndex => $skill)

                    <div class="duration-section bg-uimm-white border-blue-3 text-uimm-blue-3 ml-40 {{ ($skillIndex != 0) && (!empty($skill['modules'])) ? 'page-break' : 'auto-break' }}">

                        <div class="duration-container">

                            <div class="duration-title">
                                <p class="duration-title-text text-uimm-blue-3">Compétence <strong>{{ $skill['title'] }}</strong></p>
                            </div>

                            <div class="hour-formation-2">
                                <p class="hour-formation-text-1 text-uimm-blue-3">{{ isset($skill['hours_duration']) ? str_replace('.', ',', $skill['hours_duration']) : '0' }}h</p>
                            </div>

                        </div>

                    </div>

                    @if (isset($skill['modules']) && !empty($skill['modules']))

                        @foreach ($skill['modules'] as $moduleIndex => $module)
                        
                            @if ($module['is_visible'])
                                @include('pdf.pdf-product.global-pdf-product-components.pdf-product-cadre-module')
                            @endif

                        @endforeach

                    @endif

                @endforeach
                            
            @endif

        @endforeach

    @endif

@endif