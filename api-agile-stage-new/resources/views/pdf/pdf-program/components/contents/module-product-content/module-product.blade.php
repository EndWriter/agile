@if (isset($chapters['json']['link_object']['link_object']['page_break']) && $chapters['json']['link_object']['link_object']['page_break'] == "true")
    <div class="page-break"></div>
@endif

<div class="border-blue-3">
    
    {{-- Affichage du titre de l'élément module --}}
    <div class="formation-cadre-section-2">

        <div class="product-title">
            <h2 id="{{ $chapters['title'] }}" class="product-title-text">{{ $chapters['title'] }}</h2>
        </div>
        @php
            if($duration['sections']) {
                if($duration['sections'][$indexSections -1]['chapters'][$indexChapters]) {
                    $hours_duration = $duration['sections'][$indexSections -1]['chapters'][$indexChapters]['value'];
                }
            }
        @endphp
        <div class="hour-product-2">
            <p class="hour-formation-text-1 text-uimm-blue-3">{{ isset($hours_duration) ? str_replace('.', ',', $hours_duration) : '0' }}h</p>
        </div>
    </div>
    {{-- <div class="duration-section bg-uimm-white border-blue-3 text-uimm-blue-3">

        <div class="duration-container">

            <div class="duration-title">

                <p class="duration-title-text text-uimm-blue-3">
                    Module
                    <strong>
                        {{ isset($chapters['json']['link_object']['link_object']['title']) ? $chapters['json']['link_object']['link_object']['title'] : ""}}
                    </strong>
                </p>

            </div>

        </div>

    </div> --}}

    {{-- <div class="cadre bg-uimm-blue-3 cadre-container">

        <div class="pratique_title_container">
            <p class="title_pratique">En pratique</p>
        </div>

    </div> --}}

    {{-- Affichage du contenu du produit --}}

    @include('pdf.pdf-program.global-pdf-program-components.module-product-content-cadre')
    
</div>