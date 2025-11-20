{{-- <div class="duration-section bg-uimm-blue-3">
    <div class="duration-container">
        <div class="duration-title">
            <p class="duration-title-text text-uimm-white bold">Formation</p>
        </div>
    </div>
</div> --}}
@if ($data['type'] === 'CERTIFICATION')
    @include('pdf.pdf-product.components.contents.pdf_certification_content')
@elseif ($data['type'] === 'BLOCK')
    @include('pdf.pdf-product.components.contents.pdf_block_content')
@elseif ($data['type'] === 'SKILL')
    @include('pdf.pdf-product.components.contents.pdf_skill_content')
@endif