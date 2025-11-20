@if (isset($chapters) && !empty($chapters) && isset($chapters['is_visible']) && !empty($chapters['is_visible']) && $chapters['is_visible'])
    @php
        $durationForm = $duration['sections'][$indexSections]['chapters'][$indexChapters];
    @endphp
    
    <div class="duration-section-module bg-uimm-white border-blue-3-duration">

        <div class="duration-container">

            <div class="duration-text-1">
                <p class="duration-text text-uimm-blue-3">{{ isset($chapters['name']) ? $chapters['name'] : ""}}</p>
            </div>

            <div class="hour-text-1">
                <p class="hour-text">
                    {{ isset($durationForm['value']) ? str_replace('.', ',', $durationForm['value']) : '' }}h
                </p>
            </div>
            

        </div>

    </div>

@endif