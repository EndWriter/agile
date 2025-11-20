@if(isset($data) && !empty($data))

    <div class="header-section">

        <div class="header-container">
            <div class="header-title">
                <p class="header-title-text">
                    {{ 
                        mb_strlen($data['title']) <= 120 
                            ? $data['title'] 
                            : (($pos = mb_strrpos(mb_substr($data['title'], 0, 120), ' ')) !== false 
                                ? mb_substr($data['title'], 0, $pos) . '...' 
                                : mb_substr($data['title'], 0, 120) . '...')
                    }}
                </p>
            </div>

            @if(isset($domainData) && isset($data['domain']) && array_key_exists($data['domain'], $domainData))

                <div class="second-title">

                    @php $class = mb_strlen($data['title']) > 71 ? "nav-domaine-low" : "nav-domaine" @endphp
                    
                    @if($domainData[$data['domain']]['logo'] !== null)

                        <img class="{{ $class }}" style="width: 55px; height: 55px;" src="{{ $domainData[$data['domain']]['logo'] }}">

                    @else

                        <div class="code_domain">
                            {{ $domainData[$data['domain']]['code'] }}
                        </div>

                    @endif

                </div>

            @endif

        </div>

    </div>

@endif