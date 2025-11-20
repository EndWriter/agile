@if (isset($data['link_object']) && !empty($data['link_object']))

    <div class="duration-section bg-uimm-blue-3">

        <div class="duration-container">

            <div class="duration-title">
                <p class="duration-title-text text-uimm-white">Compétence <strong>{{ isset($data['link_object']['title']) ? $data['link_object']['title'] : "" }}</strong></p>
            </div>

        </div>

    </div>

    @if (isset($data['link_object']['modules']) && !empty($data['link_object']['modules']))
    
        @foreach ($data['link_object']['modules'] as $moduleIndex => $module)

            @include('pdf.pdf-formation.global-pdf-product-components.pdf-product-cadre-module')

        @endforeach

    @endif

@endif