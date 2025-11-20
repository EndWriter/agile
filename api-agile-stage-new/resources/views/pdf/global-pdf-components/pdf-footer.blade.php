<!-- Footer Section -->
<div class="footer-section">
    <div class="float-left">
        <img src="{{ isset($configData['structure_logo']) ? $configData['structure_logo'] : public_path('images/logo-uimm.png') }}" />
    </div>
    @foreach ($configData['footer_lines'] as $index => $line)
        @if (empty($line) || $line == null)
            <p><span class="text-uimm-white text-mini">.</p>
            <p><span class="text-uimm-white text-mini">.</p>
            <p><span class="text-uimm-white text-mini">.</p>
        @endif
    @endforeach
    <div class="float-right">
        <div>
            @if (!empty($configData['footer_lines']))
                @if (!empty($configData['footer_lines'][0]))
                    <div class="footer-header">
                        <p class="bold">
{{ ltrim($configData['footer_lines'][0] ?? "Pôle formation UIMM", " \t\n\r\0\x0B\xA0") }}
                        </p>
                    </div>
                @endif
                @foreach ($configData['footer_lines'] as $index => $line)
                    @if ($index > 0 && !empty($line))
                        <p>{{ $line }}</p>
                    @else
                        <p><span class="text-uimm-white text-mini">.</p>
                    @endif
                @endforeach
            @endif
        </div>
        @foreach ($configData['footer_lines'] as $index => $line)
            @if (empty($line) || $line == null)
                <p><span class="text-uimm-white text-mini">.</p>
                <p><span class="text-uimm-white text-mini">.</p>
                <p><span class="text-uimm-white text-mini">.</p>
            @endif
        @endforeach
    </div>
    <div class="page-number">
        <p> 1/2 </p>
    </div>
    </div>
</div>