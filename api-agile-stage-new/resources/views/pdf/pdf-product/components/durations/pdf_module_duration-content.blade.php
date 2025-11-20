<div class="duration-section-text-1 bg-uimm-white">

    <div class="duration-container-text-1">

        <div class="duration-text-1">
            <p class="duration-text text-uimm-blue-3">{{ isset($data['link_object']['link_object']['title']) ? $data['link_object']['link_object']['title'] : "" }}</p>
        </div>

         <div class="hour-text-1">
            <p class="hour-text">{{ isset($duration['value']) ? str_replace('.', ',', $duration['value']) : '' }}h</p>
        </div>

    </div>

</div>