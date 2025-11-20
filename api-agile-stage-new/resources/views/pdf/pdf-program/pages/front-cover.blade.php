<div class="couv-section">

    <div class="img-couv-header-container">
        <img class="img-couv-header" src="{{ isset($configData["top_cover_image"]) ? $configData["top_cover_image"] : public_path("images/PDF-Couverture-Header.png") }}" />
    </div>

    <div class="title-couv-container">

        <p class="title-couv-fix">{{ isset($chapters['json']['titled']) ? $chapters['json']['titled'] : ""}}</p>
        <p class="title-couv-main">{!! isset($data['pdf_title']) && !empty($data['pdf_title']) ? $data['pdf_title'] : $chapters['json']['program_name'] !!}</p>

        <div class="title-client-container">
            <p class="title-client">{{ isset($data['offer']) ? $data['offer'] : ""}}</p>
        </div>

    </div>

    <div class="contact-container">

        <div class="contact-row">

            <p>Votre contact</p>
            <p class="bold">{{ isset($chapters['json']['contact']) ? $chapters['json']['contact'] : ""}}</p>

        </div>

        @if (isset($chapters['json']['phone']) && !empty($chapters['json']['phone'])) 

            <div class="contact-row">
    
                <p>Tél</p>
                <p class="bold">{{ isset($chapters['json']['phone']) ? $chapters['json']['phone'] : ""}}</p>
    
            </div>
            
        @endif

        <div class="contact-row">

            <p>E-Mail</p>
            <p class="bold">{{ isset($chapters['json']['mail']) ? $chapters['json']['mail'] : ""}}</p>

        </div>

    </div>

    <div class="img-couv-footer-container">
        <img class="img-couv-footer" src="{{  isset($configData["bottom_cover_image"]) ? $configData["bottom_cover_image"] : public_path("images/PDF-Couverture-Footer.png") }}" />
    </div>

</div>

<div class="date-section-main-page">

    <div class="date-container">

        <div class="update-container">
            
            @php
                use Carbon\Carbon;
        
                $last_modif = null;
        
                if (!empty($data['last_modif'])) {
                    $last_modif = Carbon::parse($data['last_modif'])->translatedFormat('l d F Y');
                }
            @endphp
        
            @if($last_modif)
                <p>Mis à jour le {{ $last_modif }}</p>
            @endif

        </div>

    </div>

</div>