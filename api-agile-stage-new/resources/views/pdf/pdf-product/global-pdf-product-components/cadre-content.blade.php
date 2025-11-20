<div class="cadre-container @if ($loop->last && count($d) % 2 != 0) last_cell_container @else cell_container @endif">

    @if (isset($d['title']) && !empty($d['title']))
        
        <div class="title-with-icon">
            <div class="svg-container">
                <img class="img-svg" style="width: 1.85px; height: 1.85px;" src="data:image/svg+xml;base64,{{ base64_encode(getSVG($d['name'])) }}" alt="SVG Icon">
            </div>
            <div class="title-container">
                <p class="cell_title">{{ $d['title'] }}</p>
            </div>
        </div>

    @endif

    @if (isset($d) && !empty($d['content']))

        <div class="cell_text">

            @php
                if (isset($d['content']) && !empty($d['content'])) {
                    $cleanedContent = preg_replace('/\p{Cf}/u', '', $d['content']);
                } else {
                    $cleanedContent = "";
                }
            @endphp

            <p>{!! $cleanedContent !!}</p>

        </div>

    @endif
    
</div>