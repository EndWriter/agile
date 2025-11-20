@if (isset($chapters['is_visible']) && !empty($chapters['is_visible'] && $chapters['is_visible'] === true))
    
    @if (isset($chapters['json']) && !empty($chapters['json']))

        <div class="border-blue-3">

            <div class="stage-cadre-section-1">
                
                <div class="formation-title-text-1">
                    <h2 id="" class="">{{ $chapters['json']['title'] }}</h2>
                </div>
                
                <div class="hour-stage-1">
                    <h2 id="{{$chapters['json']['title']}}" class="text-uimm-blue-3 bold">{{ $chapters['hours_duration'] }}h</h2>
                </div>
                
            </div>
            
            {{-- Affichage du cadre rythme --}}
            @if(isset($chapters['json']['rythme']) && !empty($chapters['json']['rythme']))

                <div class="cadre bg-uimm-white cadre-container border-blue-3">

                    <div class="title-with-icon">

                        <div class="svg-container">

                            <img class="img-svg text-uimm-blue-3" style="width: 1.85px; height: 1.85px;" src="data:image/svg+xml;base64,{{ base64_encode('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" width="80" height="80" fill="#146187">
                                <path d="M341.333 298.667c0-23.564 19.103-42.667 42.667-42.667h256c23.565 0 42.667 19.103 42.667 42.667s-19.102 42.667-42.667 42.667h-256c-23.564 0-42.667-19.103-42.667-42.667z"/>
                                <path d="M341.333 469.333c0-23.565 19.103-42.667 42.667-42.667h256c23.565 0 42.667 19.102 42.667 42.667s-19.102 42.667-42.667 42.667h-256c-23.564 0-42.667-19.102-42.667-42.667z"/>
                                <path d="M128 213.333c0-70.692 57.308-128 128-128h512c70.694 0 128 57.308 128 128v512c0 23.565-19.102 42.667-42.667 42.667v85.333c23.565 0 42.667 19.102 42.667 42.667s-19.102 42.667-42.667 42.667h-597.333c-70.692 0-128-57.306-128-128v-597.333zM768 853.333v-85.333h-512c-23.564 0-42.667 19.102-42.667 42.667s19.103 42.667 42.667 42.667h512zM810.667 682.667v-469.333c0-23.564-19.102-42.667-42.667-42.667h-512c-23.564 0-42.667 19.103-42.667 42.667v476.617c13.345-4.715 27.706-7.283 42.667-7.283h554.667z"/>
                            </svg>') }}" alt="SVG Icon">

                        </div>
                        <div class="title-container">
                            <p class="cell_title text-uimm-blue-3">Période et rythme</p>
                        </div>
                    </div>

                    <div class="cadre-text text-uimm-blue-3">

                        @php
                            if (isset($chapters['json']['rythme']) && !empty($chapters['json']['rythme'])) {
                                $cleanedContent = preg_replace('/\p{Cf}/u', '', $chapters['json']['rythme']);
                            } else {
                                $cleanedContent = "";
                            }
                        @endphp
                        <p>{!! $cleanedContent !!}</p>

                    </div>

                </div>

            @endif

            {{-- Affichage du cadre description --}}
            @if(isset($chapters['json']['description']) && !empty($chapters['json']['description']))

                <div class="cadre bg-uimm-blue-3 cadre-container mt-10">

                    <div class="title-with-icon">

                        <div class="svg-container">
                            <img class="img-svg text-uimm-white" style="width: 1.85px; height: 1.85px;" src="data:image/svg+xml;base64,{{ base64_encode('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" width="80" height="80" fill="#ffffff">
                                <path d="M341.333 298.667c0-23.564 19.103-42.667 42.667-42.667h256c23.565 0 42.667 19.103 42.667 42.667s-19.102 42.667-42.667 42.667h-256c-23.564 0-42.667-19.103-42.667-42.667z"/>
                                <path d="M341.333 469.333c0-23.565 19.103-42.667 42.667-42.667h256c23.565 0 42.667 19.102 42.667 42.667s-19.102 42.667-42.667 42.667h-256c-23.564 0-42.667-19.102-42.667-42.667z"/>
                                <path d="M128 213.333c0-70.692 57.308-128 128-128h512c70.694 0 128 57.308 128 128v512c0 23.565-19.102 42.667-42.667 42.667v85.333c23.565 0 42.667 19.102 42.667 42.667s-19.102 42.667-42.667 42.667h-597.333c-70.692 0-128-57.306-128-128v-597.333zM768 853.333v-85.333h-512c-23.564 0-42.667 19.102-42.667 42.667s19.103 42.667 42.667 42.667h512zM810.667 682.667v-469.333c0-23.564-19.102-42.667-42.667-42.667h-512c-23.564 0-42.667 19.103-42.667 42.667v476.617c13.345-4.715 27.706-7.283 42.667-7.283h554.667z"/>
                            </svg>') }}" alt="SVG Icon">
                        </div>

                        <div class="title-container">
                            <p class="cell_title text-uimm-white">Description</p>
                        </div>

                    </div>

                    <div class="cadre-text">

                        @php
                            if (isset($chapters['json']['description']) && !empty($chapters['json']['description'])) {
                                $cleanedContent = preg_replace('/\p{Cf}/u', '', $chapters['json']['description']);
                            } else {
                                $cleanedContent = "";
                            }
                        @endphp
                        <p>{!! $cleanedContent !!}</p>

                    </div>

                </div>

            @endif

        </div>
    
    @endif
    {{-- @endforeach --}}

@endif