@if (isset($data['link_object']['link_object']) && !empty($data['link_object']['link_object']))

    <div class="duration-section bg-uimm-white border-blue-3 text-uimm-blue-3">

        <div class="duration-container">

            <div class="duration-title">
                <p class="duration-title-text">Compétence <strong>{{ isset($data['link_object']['link_object']['title']) ? $data['link_object']['link_object']['title'] : "" }}</strong></p>
            </div>

            <div class="hour-formation-2">
                <p class="hour-formation-text-1 text-uimm-blue-3">{{ isset($data['link_object']['link_object']['hours_duration']) ? str_replace('.', ',', $data['link_object']['link_object']['hours_duration']) : '0' }}h</p>
            </div>

        </div>

    </div>

    @if (isset($data['link_object']['link_object']['modules']) && !empty($data['link_object']['link_object']['modules']))
    
        @foreach ($data['link_object']['link_object']['modules'] as $moduleIndex => $module)

            @include('pdf.pdf-product.global-pdf-product-components.pdf-product-cadre-module')

        @endforeach

    @endif

@endif