@php 
$quarterDayDuration = $module['quarter_day_duration'] ?? null;
$hoursDuration = $module['hours_duration'] ?? null;

$module['duration'] = $quarterDayDuration !== null 
    ? $quarterDayDuration * 1.75 
    : ($hoursDuration ?? 0);
@endphp
{{-- Affichage du cadre du contenu du module --}}
<div class="formation-cadre-section-1 ml-40">

    <div class="formation-container-1 ">

        <div class="formation-title-1">
            <p class="formation-title-text-1 text-uimm-blue-3">{{$module['title'] }}</p>
        </div>
        <div class="hour-formation-1">
            <p class="hour-formation-text-1 text-uimm-blue-3">{{ isset($module['duration']) ? str_replace('.', ',', $module['duration']) : '' }}h</p>
        </div>

    </div>

    @if (isset($module['fields']) && !empty($module['fields']))
    
        {{-- Variables pour stocker les champs --}}
        @php
            $goalsField = null;
            $programField = null;
            $methodField = null;
            
            // Parcourir tous les champs et les stocker selon leur nom
            foreach ($module['fields'] as $field) {
                if (isset($field['name']) && !empty($field['name'])) {
                    if ($field['name'] === "module_goals") {
                        $goalsField = $field;
                    } elseif ($field['name'] === "module_program") {
                        $programField = $field;
                    } elseif ($field['name'] === "module_method") {
                        $methodField = $field;
                    }
                }
            }
        @endphp
        
        {{-- 1. Affichage du cadre "objectifs" de module --}}
        @if ($goalsField && isset($goalsField['content']) && !empty($goalsField['content']))
            <div class="cadre bg-uimm-blue-4 cadre-container m-5">
                <div class="title-with-icon">
                    <div class="svg-container">
                        <img class="img-svg" style="width: 1.85px; height: 1.85px;" src="data:image/svg+xml;base64,{{ base64_encode('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="80" height="80" fill="white"><path d="M813.653 210.347l-60.16 60.16c61.44 61.867 99.84 147.2 99.84 241.493 0 188.587-152.747 341.333-341.333 341.333s-341.333-152.747-341.333-341.333c0-174.080 130.133-317.44 298.667-338.347v86.187c-121.173 20.48-213.333 125.44-213.333 252.16 0 141.227 114.773 256 256 256s256-114.773 256-256c0-70.827-28.587-134.827-75.093-180.907l-60.16 60.16c30.72 31.147 49.92 73.813 49.92 120.747 0 94.293-76.373 170.667-170.667 170.667s-170.667-76.373-170.667-170.667c0-79.36 54.613-145.493 128-164.693v91.307c-25.6 14.933-42.667 41.813-42.667 73.387 0 46.933 38.4 85.333 85.333 85.333s85.333-38.4 85.333-85.333c0-31.573-17.067-58.88-42.667-73.387v-353.28h-42.667c-235.52 0-426.667 191.147-426.667 426.667s191.147 426.667 426.667 426.667c235.52 0 426.667-191.147 426.667-426.667 0-117.76-47.787-224.427-125.013-301.653z" /></svg>') }}" alt="SVG Icon">
                    </div>
                    <div class="title-container">
                        <p class="cell_title text-white">{{ $goalsField['title'] }}</p>
                    </div>
                </div>
                <div class="cadre-text">
                    @php
                        $cleanedContent = isset($goalsField['content']) && !empty($goalsField['content']) 
                            ? preg_replace('/\p{Cf}/u', '', $goalsField['content']) 
                            : "";
                    @endphp
                    <p>{!! $cleanedContent !!}</p>
                </div>
            </div>
        @endif
        
        {{-- 2. Affichage du cadre "programme" de module --}}
        @if ($programField && isset($programField['content']) && !empty($programField['content']))
            <div class="cadre bg-uimm-blue-3 cadre-container m-5">
                <div class="title-with-icon">
                    <div class="svg-container">
                        <img class="img-svg" style="width: 1.85px; height: 1.85px;" src="data:image/svg+xml;base64,{{ base64_encode('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="80" height="80" fill="white"><path d="M810.667 170.667h-42.667v-85.333h-85.333v85.333h-341.333v-85.333h-85.333v85.333h-42.667c-46.933 0-85.333 38.4-85.333 85.333v597.333c0 46.933 38.4 85.333 85.333 85.333h597.333c46.933 0 85.333-38.4 85.333-85.333v-597.333c0-46.933-38.4-85.333-85.333-85.333zM810.667 853.333h-597.333v-426.667h597.333v426.667zM213.333 341.333v-85.333h597.333v85.333h-597.333zM298.667 512h426.667v85.333h-426.667v-85.333zM298.667 682.667h298.667v85.333h-298.667v-85.333z" /></svg>') }}" alt="SVG Icon">
                    </div>
                    <div class="title-container">
                        <p class="cell_title text-white">{{ $programField['title'] }}</p>
                    </div>
                </div>
                <div class="cadre-text">
                    @php
                        $cleanedContent = isset($programField['content']) && !empty($programField['content']) 
                            ? preg_replace('/\p{Cf}/u', '', $programField['content']) 
                            : "";
                    @endphp
                    <p>{!! $cleanedContent !!}</p>
                </div>
            </div>
        @endif
        
        {{-- 3. Affichage du cadre "méthode" de module --}}
        @if ($methodField && isset($methodField['content']) && !empty($methodField['content']))
            <div class="cadre bg-uimm-white cadre-container border-uimm-blue-3 m-5">
                <div class="title-with-icon">
                    <div class="svg-container">
                        <img class="img-svg text-uimm-blue-3" style="width: 1.85px; height: 1.85px;" src="data:image/svg+xml;base64,{{ base64_encode('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" width="80" height="80" fill="#146187">
                            <path d="M341.333 298.667c0-23.564 19.103-42.667 42.667-42.667h256c23.565 0 42.667 19.103 42.667 42.667s-19.102 42.667-42.667 42.667h-256c-23.564 0-42.667-19.103-42.667-42.667z"/>
                            <path d="M341.333 469.333c0-23.565 19.103-42.667 42.667-42.667h256c23.565 0 42.667 19.102 42.667 42.667s-19.102 42.667-42.667 42.667h-256c-23.564 0-42.667-19.102-42.667-42.667z"/>
                            <path d="M128 213.333c0-70.692 57.308-128 128-128h512c70.694 0 128 57.308 128 128v512c0 23.565-19.102 42.667-42.667 42.667v85.333c23.565 0 42.667 19.102 42.667 42.667s-19.102 42.667-42.667 42.667h-597.333c-70.692 0-128-57.306-128-128v-597.333zM768 853.333v-85.333h-512c-23.564 0-42.667 19.102-42.667 42.667s19.103 42.667 42.667 42.667h512zM810.667 682.667v-469.333c0-23.564-19.102-42.667-42.667-42.667h-512c-23.564 0-42.667 19.103-42.667 42.667v476.617c13.345-4.715 27.706-7.283 42.667-7.283h554.667z"/>
                        </svg>') }}" alt="SVG Icon">
                    </div>
                    <div class="title-container">
                        <p class="cell_title">{{ $methodField['title'] }}</p>
                    </div>
                </div>
                <div class="cadre-text-blue-3">
                    @php
                        $cleanedContent = isset($methodField['content']) && !empty($methodField['content']) 
                            ? preg_replace('/\p{Cf}/u', '', $methodField['content']) 
                            : "";
                    @endphp
                    <p class="text-uimm-blue-3">{!! $cleanedContent !!}</p>
                </div>
            </div>
        @endif
        
    @endif

</div>