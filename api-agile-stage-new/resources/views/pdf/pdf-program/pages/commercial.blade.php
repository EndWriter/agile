@foreach ($chapters['json'] as $json)
    {{-- Affichage de la page verison 1 --}}

    @if($json['type'] == "Free page 1")

        @include('pdf.pdf-program.components.contents.commercial-free-page-content.free-page-1')

    @endif

    {{-- Affichage de la page version 2 --}}

    @if($json['type'] == "Free page 2")

        @include('pdf.pdf-program.components.contents.commercial-free-page-content.free-page-2')

    @endif

    {{-- Affichage de la page version 3 --}}

    @if($json['type'] == "Free page 3")

        @include('pdf.pdf-program.components.contents.commercial-free-page-content.free-page-3')

    @endif

    {{-- Affichage de la page version 4 --}}

    @if($json['type'] == "Free page 4")

        @include('pdf.pdf-program.components.contents.commercial-free-page-content.free-page-4')

    @endif

    @if (!$loop->last)
        <div class="page-break"></div>
    @endif
    
@endforeach