@if (isset($chapters['json']) && !empty($chapters['json']))
    {{-- Condition pour afficher les éléments des produits --}}

    @if (strtolower($chapters['json']['link_object']['type']) === 'certification')
        {{-- Affichage des élément d'un produit avec une certification --}}

        @include('pdf.pdf-program.components.contents.certification-product-content.certification-product')

        @if (isset($chapters['json']['link_object']['page_break']) && $chapters['json']['link_object']['page_break'] == "true")
            <div class="page-break"></div>
        @endif
        
    @elseif (strtolower($chapters['json']['link_object']['type']) === 'block')
        
        {{-- Affichage des élément d'un produit avec un bloc --}}

        @include('pdf.pdf-program.components.contents.block-product-content.block-product')

    @elseif (strtolower($chapters['json']['link_object']['type']) === 'skill')

        {{-- Affichage des élément d'un produit avec un bloc --}}

        @include('pdf.pdf-program.components.contents.skill-product-content.skill-product')

    @elseif (strtolower($chapters['json']['link_object']['type']) === 'module')

        {{-- Affichage des élément d'un produit avec un module --}}

        @include('pdf.pdf-program.components.contents.module-product-content.module-product')

    @endif

@endif