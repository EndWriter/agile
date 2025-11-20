<div class="w-4-5 py-6">
    @php
        $img_height = 800
    @endphp

    {{-- Affichage du titre de la page --}}

    @if (isset($json['page_title']) && $json['page_title'] !== "")

        @php
            $img_height = $img_height - 50
        @endphp

        <div class="cadre bg-uimm-gray-1">
            <h2 id="{{ $json['page_title'] }}" class="main-title">{!! $json['page_title'] !!}</h2>
        </div>

    @endif

    @if (isset($json['image_source']))

        {{-- Affichage de l'image de la page --}}

        <div class="image-section-page-1 mt-10">

            <img style="max-height:{{ $img_height }}px" src="{{ $json['image_source'] }}" />

            @if (isset($json['legende_image']) && !empty($json['legende_image']) || isset($json['credit_image']) && !empty($json['credit_image']))

                <div class="credit-section">

                    @if (isset($json['legende_image']) && !empty($json['legende_image']))
                        <p class="float-left">{!! $json['legende_image'] !!}</p>
                    @endif

                    @if (isset($json['credit_image']) && !empty($json['credit_image']))
                        <p class="float-right">{!! $json['credit_image'] !!}</p>
                    @endif
                    
                </div>  

            @endif

        </div>

    @endif

</div>