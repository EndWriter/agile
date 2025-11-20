@if (isset($chapters) && !empty($chapters) && isset($chapters['is_visible']) && !empty($chapters['is_visible']) && $chapters['is_visible'])
    
    <div class="duration-section-text-1 bg-uimm-white border-blue-3-duration ml-20">

        <div class="duration-container-text-1">

            <div class="duration-text-1">
                <p class="duration-text text-uimm-blue-3">{{ isset($chapters['name']) ? $chapters['name'] : ""}}</p>
            </div>

            <div class="hour-text-1">
                <p class="hour-text">
                    {{ isset($chapters['value']) ? str_replace('.', ',', $chapters['value']) : '' }}h
                </p>
            </div>
            

        </div>

    </div>

@endif