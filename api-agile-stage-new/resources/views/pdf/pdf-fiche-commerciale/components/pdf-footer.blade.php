<!-- Footer Section -->
<div class="footer-section">
    <div class="float-left"><img src="{{ public_path("images/logo-uimm.png") }}" /></div>
        <div class="float-right">
            @if (!empty($configData['footer_lines'][0]))
                <div class="footer-header">
                    <p class="bold">
                        {{ $configData['footer_lines'][0] ?? "Pôle formation UIMM" }}
                    </p>
                   
                </div>
            @endif
            <div>
                @if (!empty($configData['footer_lines']))
                    @foreach ($configData['footer_lines'] as $index => $line)
                        @if ($index > 0 && !empty($line)) {{-- Skip first line, already used above --}}
                            <p>{{ $line }}</p>
                        @endif
                    @endforeach
                @else
                    {{-- Fallback hardcoded content --}}
                    <p><span class="bold">Département :</span> Numéro Rue/Avenue - Code Postal/Ville - Tél.</p>
                    <p><span class="bold">Département :</span> Numéro Rue/Avenue - Code Postal/Ville - Tél.</p>
                    <p><span class="bold">Département :</span> Numéro Rue/Avenue - Code Postal/Ville - Tél.</p>
                    <p><span class="bold">Département :</span> Numéro Rue/Avenue - Code Postal/Ville - Tél.</p>
                @endif
            </div>
        </div>
        <div class="page-number">
            <p> 1/2 </p>
        </div>
    </div>
</div>