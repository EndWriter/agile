@if (isset($data['link_object']['link_object']) && !empty($data['link_object']['link_object']))

    <div class="duration-section bg-uimm-white border-blue-3 text-uimm-blue-3">

        <div class="duration-container">

            <div class="duration-title">
                <p class="duration-title-text">{{ $data['type'] ? $data['type'] : "" }} <strong>{{ $data['link_object']['link_object']['title'] ? $data['link_object']['link_object']['title'] : "" }}</strong></p>
            </div>

            <div class="hour-formation-2">
                <p class="hour-formation-text-1 text-uimm-blue-3">{{ isset($data['link_object']['link_object']['hours_duration']) ? str_replace('.', ',', $data['link_object']['link_object']['hours_duration']) : '0' }}h</p>
            </div>

        </div>

    </div>

    @if (isset($data['link_object']['link_object']['competences']) && !empty($data['link_object']['link_object']['competences']))

        @foreach ($data['link_object']['link_object']['competences'] as $skillIndex => $skill)

            <div class="duration-section bg-uimm-white border-blue-3 text-uimm-blue-3 ml-40 {{ ($skillIndex == 0) ? 'auto-break' : 'page-break' }}">
                
                <div class="duration-container">

                    <div class="duration-title">
                        <p class="duration-title-text text-uimm-blue-3">Compétence <strong>{{ $skill['title'] }}</strong></p>
                    </div>

                    <div class="hour-formation-2">
                        <p class="hour-formation-text-1 text-uimm-blue-3">{{ isset($skill['hours_duration']) ? str_replace('.', ',', $skill['hours_duration']) : '0' }}h</p>
                    </div>

                </div>

            </div>

            @if ($skill['modules'])

                @foreach ($skill['modules'] as $moduleIndex => $module)
                    @include('pdf.pdf-formation.global-pdf-product-components.pdf-product-cadre-module')
                @endforeach

            @endif

        @endforeach

    @endif

@endif