<div class="w-4-5 py-6">
    @php
        $img_height = 800
    @endphp

    {{-- Affichage du titre de la page --}}

    @if (isset($chapters['json']['page_title']) && $chapters['json']['page_title'] !== "")

        @php
            $img_height = $img_height - 50
        @endphp

        <div class="cadre bg-uimm-gray-1">
            <h2 id="{{ $chapters['json']['page_title'] }}" class="main-title">{!! $chapters['json']['page_title'] !!}</h2>
        </div>

    @endif

    @if (isset($chapters['json']['image_source']))

        {{-- Affichage de l'image de la page --}}

        <div class="image-section-page-1">

            <img style="max-height:{{ $img_height }}px" src="{{ $chapters['json']['image_source'] }}" />

            @if (isset($chapters['json']['legende_image']) && !empty($chapters['json']['legende_image']) || isset($chapters['json']['credit_image']) && !empty($chapters['json']['credit_image']))

                <div class="credit-section">

                    @if (isset($chapters['json']['legende_image']) && !empty($chapters['json']['legende_image']))
                        <p class="float-left">{!! $chapters['json']['legende_image'] !!}</p>
                    @endif

                    @if (isset($chapters['json']['credit_image']) && !empty($chapters['json']['credit_image']))
                        <p class="float-right">{!! $chapters['json']['credit_image'] !!}</p>
                    @endif
                    
                </div>  

            @endif

        </div>

    @endif

</div>