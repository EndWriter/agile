<div class="duration-section bg-uimm-blue-3">
    <div class="duration-container">
        <div class="duration-title">
            <p class="duration-title-text text-uimm-white bold">Synthèse des durées</p>
        </div>
        {{-- <div class="second-duration">
            <p class="second-duration-text">{{ isset($data['duration']) ? str_replace('.', ',', $data['duration']) : '' }} heures</p>
        </div> --}}
    </div>
</div>

@if ($data['type'] == 'CERTIFICATION')
    @include('pdf.pdf-formation.components.durations.pdf-product-certification-duration')
@elseif ($data['type'] === 'BLOCK')
    @include('pdf.pdf-formation.components.durations.pdf_block_content-duration')
@elseif ($data['type'] === 'SKILL')
    @include('pdf.pdf-formation.components.durations.pdf_skill_content-duration')
@elseif ($durationForm['type'] === 'module')
    @include('pdf.pdf-formation.components.durations.pdf_module_duration-content')
@endif