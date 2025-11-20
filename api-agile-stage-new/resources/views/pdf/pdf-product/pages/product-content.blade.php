    @if ($data['type'] !== 'MODULE')

        {{-- Affichage du code interne --}}

        @if(isset($data["link_object"]['link_object']) && !empty($data["link_object"]['link_object']))

            {{-- Cadre Pratique --}}

            <div class="cadre bg-uimm-blue-3 cadre-container">

                <div class="pratique_title_container">
                    <p class="title_pratique">En pratique</p>
                </div>

            </div>

            {{-- Cadre Code --}}

            <div class="code_cadre cadre-container ">

                @if(isset($data["link_object"]['link_object']["external_code"]) && !empty($data["link_object"]['link_object']["external_code"]))

                    <div class="code_title_container">
                        <p class="title_code">Code France compétences {{$data["link_object"]['link_object']["external_code"]}}</p>
                    </div>

                @endif

                @if(isset($data['link_object']['link_object']["internal_code"]) && !empty($data['link_object']['link_object']["internal_code"]))

                    <div class="code_cadre_text">
                        <p>Code interne : {!! isset($data['link_object']['link_object']["internal_code"]) ? $data['link_object']['link_object']["internal_code"] : "" !!}</p>
                    </div>

                @endif

            </div>

        @endif

    @endif

    @php

        // Get the fields by their keys
        $array_keys = [
            "formation_long_objectives",
            "formation_program",
            "formation_long_program",
            "formation_long_method",
            "product_access",
            "product_long_prerequisites",
            "product_long_public",
            "formation_handicap",
            "product_cost",
            "formation_duration",
            "formation_long_evaluation",
            "formation_validation"
        ];

        // Initiliaze an empty array to store the values
        $valuesArray = [];
            

        // Iterate on product and formation fields to store the values in the array
        foreach ($data['link_object']['fields'] as $field) {
            if (in_array($field['name'], $array_keys)) {
                $valuesArray[$field['name']] = preg_replace('/\p{Cf}/u', '', $field['content']);
            }
        }

        foreach ($data['fields'] as $field) {
            if (in_array($field['name'], $array_keys)) {
                $valuesArray[$field['name']] = preg_replace('/\p{Cf}/u', '', $field['content']);
            }
        }
        // dd($valuesArray, isset($valuesArray['formation_long_objectives']) && $valuesArray['formation_long_objectives'] !== null && !empty($valuesArray['formation_long_objectives']));
        // dd($valuesArray);
    @endphp

    {{-- Affichage du cadre "objectif" --}}

    @if (isset($valuesArray['formation_long_objectives']) && $valuesArray['formation_long_objectives'] !== null && !empty($valuesArray['formation_long_objectives']))
        <div class="cadre bg-uimm-blue-4 cadre-container mt-10">
            <div class="title-with-icon">
                <div class="svg-container">
                    <img class="img-svg" style="width: 1.85px; height: 1.85px;" src="data:image/svg+xml;base64,{{ base64_encode('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="80" height="80" fill="white"><path d="M813.653 210.347l-60.16 60.16c61.44 61.867 99.84 147.2 99.84 241.493 0 188.587-152.747 341.333-341.333 341.333s-341.333-152.747-341.333-341.333c0-174.080 130.133-317.44 298.667-338.347v86.187c-121.173 20.48-213.333 125.44-213.333 252.16 0 141.227 114.773 256 256 256s256-114.773 256-256c0-70.827-28.587-134.827-75.093-180.907l-60.16 60.16c30.72 31.147 49.92 73.813 49.92 120.747 0 94.293-76.373 170.667-170.667 170.667s-170.667-76.373-170.667-170.667c0-79.36 54.613-145.493 128-164.693v91.307c-25.6 14.933-42.667 41.813-42.667 73.387 0 46.933 38.4 85.333 85.333 85.333s85.333-38.4 85.333-85.333c0-31.573-17.067-58.88-42.667-73.387v-353.28h-42.667c-235.52 0-426.667 191.147-426.667 426.667s191.147 426.667 426.667 426.667c235.52 0 426.667-191.147 426.667-426.667 0-117.76-47.787-224.427-125.013-301.653z" /></svg>') }}" alt="SVG Icon">
                </div>
                <div class="title-container">
                    <p class="cell_title text-white">Objectifs</p>
                </div>
            </div>
            <div class="cadre-text">
                <p>{!! $valuesArray['formation_long_objectives']  !!}</p>
            </div>
        </div>
    @endif

    @if ($data['type'] == 'MODULE')

        @if (isset($valuesArray['formation_long_program']) && $valuesArray['formation_long_program'] !== null && !empty($valuesArray['formation_long_program']))
                
            @if (isset($valuesArray['formation_long_program']) && !empty($valuesArray['formation_long_program']))

                <div class="cadre bg-uimm-blue-3 cadre-container" style="margin-top: 10px;">

                    <div class="title-with-icon">
                        <div class="svg-container">
                            <img class="img-svg" style="width: 1.85px; height: 1.85px;" src="data:image/svg+xml;base64,{{ base64_encode(getSVG('formation_long_program')) }}" alt="SVG Icon">
                        </div>
                        <div class="title-container">
                            <p class="cell_title text-white">Programme</p>
                        </div>
                    </div>

                    <div class="cadre-text">
                        @php
                            if (isset($valuesArray['formation_long_program']) && !empty($valuesArray['formation_long_program'])) {
                                $cleanedContent = preg_replace('/\p{Cf}/u', '', $valuesArray['formation_long_program']);
                            } else {
                                $cleanedContent = "";
                            }
                        @endphp

                        <p>{!! $cleanedContent !!}</p>
                    </div>

                </div>

            @endif

        @endif

    @endif
    {{-- Affichage du cadre "méthode" --}}

    {{-- @if (isset($valuesArray['formation_long_method']) && $valuesArray['formation_long_method'] !== null && !empty($valuesArray['formation_long_method']))
    <div class="tab_container ">

        <div class="row_container">
                <div class="cadre-container long_cell_container">
                    <div class="title-with-icon">
                        <div class="svg-container">
                            <img class="img-svg" style="width: 1.85px; height: 1.85px;" src="data:image/svg+xml;base64,{{ base64_encode('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" width="80" height="80" fill="#146187">
                                <path d="M341.333 298.667c0-23.564 19.103-42.667 42.667-42.667h256c23.565 0 42.667 19.103 42.667 42.667s-19.102 42.667-42.667 42.667h-256c-23.564 0-42.667-19.103-42.667-42.667z"/>
                                <path d="M341.333 469.333c0-23.565 19.103-42.667 42.667-42.667h256c23.565 0 42.667 19.102 42.667 42.667s-19.102 42.667-42.667 42.667h-256c-23.564 0-42.667-19.102-42.667-42.667z"/>
                                <path d="M128 213.333c0-70.692 57.308-128 128-128h512c70.694 0 128 57.308 128 128v512c0 23.565-19.102 42.667-42.667 42.667v85.333c23.565 0 42.667 19.102 42.667 42.667s-19.102 42.667-42.667 42.667h-597.333c-70.692 0-128-57.306-128-128v-597.333zM768 853.333v-85.333h-512c-23.564 0-42.667 19.102-42.667 42.667s19.103 42.667 42.667 42.667h512zM810.667 682.667v-469.333c0-23.564-19.102-42.667-42.667-42.667h-512c-23.564 0-42.667 19.103-42.667 42.667v476.617c13.345-4.715 27.706-7.283 42.667-7.283h554.667z"/>
                            </svg>') }}" alt="SVG Icon">
                        </div>
                        <div class="title-container">
                            <p class="cell_title">Méthodes mobilisées</p>
                        </div>
                    </div>
                    <div class="cell_text">
                        <p>{!! $valuesArray['formation_long_method'] !!}</p>
                    </div>
                </div>
                
            </div>
            
        </div>
    @endif --}}

    {{-- Affichage du cadre "modalité d'accès" --}}

    {{-- @if (isset($valuesArray['product_access']) && $valuesArray['product_access'] !== null && !empty($valuesArray['product_access']))
    <div class="tab_container ">

        @php $index = 0; @endphp

        <div class="row_container">

                <div class="cadre-container long_cell_container">
                    <div class="title-with-icon">
                        <div class="svg-container">
                            <img class="img-svg" style="width: 1.85px; height: 1.85px;" src="data:image/svg+xml;base64,{{ base64_encode(getSVG('product_access')) }}" alt="SVG Icon">
                        </div>
                        <div class="title-container">
                            <p class="cell_title">Modalités d’accès</p>
                        </div>
                    </div>
                    <div class="cell_text">
                        <p>{!! $valuesArray['product_access'] !!}</p>
                    </div>
                </div>

                @php $index++; @endphp
                @if ($index % 2 == 0 && !$loop->last)
                    </div><div class="row_container">
                @endif
                
            </div>
            
        </div>
    @endif --}}

    {{-- @if (isset($valuesArray['product_long_prerequisites']) && $valuesArray['product_long_prerequisites'] !== null && !empty($valuesArray['product_long_prerequisites']))
    <div class="tab_container">

        @php $index = 0; @endphp

        <div class="row_container">

                <div class="cadre-container long_cell_container">
                    <div class="title-with-icon">
                        <div class="svg-container">
                            <img class="img-svg" style="width: 1.85px; height: 1.85px;" src="data:image/svg+xml;base64,{{ base64_encode(getSVG('product_long_prerequisites')) }}" alt="SVG Icon">
                        </div>
                        <div class="title-container">
                            <p class="cell_title">Prérequis</p>
                        </div>
                    </div>
                        <div class="cell_text">
                            
                            <p>{!! $valuesArray['product_long_prerequisites'] !!}</p>
                        </div>
                </div>
                @php $index++; @endphp
                @if ($index % 2 == 0 && !$loop->last)
                    </div><div class="row_container">
                @endif
            </div>
            
        </div>
    @endif --}}

    {{-- Affichage des cadre deux par deux --}}

    @if (isset($valuesArray))
        <div class="tab_container_litte">

            @php $index = 0; @endphp

            <div class="row_container">

                {{-- Trie des types pour l'affichage des cadres --}}

                @php
                    $order = [
                        "product_access",
                        "product_long_public",
                        "product_long_prerequisites",
                        "formation_handicap",
                        "formation_long_evaluation",
                        "formation_validation",
                        "product_cost",
                        "formation_duration",
                        // "formation_long_program"
                    ];
                    
                    // Filtrer seulement les clés qui existent dans valuesArray et qui sont dans notre ordre souhaité
                    $filteredKeys = array_filter($order, function($key) use ($valuesArray) {
                        return isset($valuesArray[$key]) && !empty($valuesArray[$key]);
                    });
                @endphp
        
                @foreach ($filteredKeys as $fieldName)
                    @php
                        $title = "";
                        $content = $valuesArray[$fieldName];
                        switch($fieldName) {
                            case "product_long_public":
                                $title = "Public";
                                break;
                            case "formation_handicap":
                                $title = "Handicap";
                                break;
                            case "formation_duration":
                                $title = "Durée";
                                break;
                            // case "formation_long_method":
                            //     $title = "Méthodes mobilisées";
                            //     break;
                            case "product_long_prerequisites":
                                $title = "Prérequis";
                                break;
                            case "product_access":
                                $title = "Modalités d'accès";
                                break;
                            case "formation_long_evaluation":
                                $title = "Modalités d'évaluation";
                                break;
                            case "formation_validation":
                                $title = "Validation";
                                break;
                            case "product_cost":
                                $title = "Coût de la formation";
                                break;
                            // case "formation_long_program":
                            //     $title = "Programme";
                            //     break;

                            
                        }
                    @endphp

                    <div class="cadre-container @if ($loop->last && count($filteredKeys) % 2 != 0) last_cell_container @else cell_container @endif">
                        <div class="title-with-icon">
                            <div class="svg-container">
                                <img class="img-svg" style="width: 1.85px; height: 1.85px;" src="data:image/svg+xml;base64,{{ base64_encode(getSVG($fieldName)) }}" alt="SVG Icon">
                            </div>
                            <div class="title-container">
                                <p class="cell_title">{{ $title }}</p>
                            </div>
                        </div>

                        <div class="cell_text">
                            <p>{!! $content !!}</p>
                        </div>
                    </div>

                    @php $index++; @endphp
                    @if ($index % 2 == 0)
                        </div><div class="row_container">
                    @endif
                @endforeach
            
                
            </div>
            
        </div>
    @endif

    {{-- Affichage du cadre "évalution" --}}

    {{-- @if (isset($valuesArray['formation_long_evaluation']) && $valuesArray['formation_long_evaluation'] !== null && !empty($valuesArray['formation_long_evaluation']))
    <div class="tab_container mt-10">

        @php $index = 0; @endphp

        <div class="row_container">

            <div class="cadre-container long_cell_container">
                <div class="title-with-icon">
                    <div class="svg-container">
                        <img class="img-svg" style="width: 1.85px; height: 1.85px;" src="data:image/svg+xml;base64,{{ base64_encode(getSVG('formation_long_evaluation')) }}" alt="SVG Icon">
                    </div>
                    <div class="title-container">
                        <p class="cell_title">Modalités d'évaluation</p>
                    </div>
                </div>
                    <div class="cell_text">
                        <p>{!! $valuesArray['formation_long_evaluation'] !!}</p>
                    </div>
            </div>
            @php $index++; @endphp
            @if ($index % 2 == 0 && !$loop->last)
                </div><div class="row_container">
            @endif
        </div>
    </div> 
                
    @endif--}}
    {{-- Affichage du cadre "validation" --}}

    @if (isset($valuesArray['formation_long_method']) && $valuesArray['formation_long_method'] !== null && !empty($valuesArray['formation_long_method']) && $data['type'] == 'MODULE')
    <div class="tab_container ">
        <div class="row_container">
                <div class="cadre-container long_cell_container">
                    <div class="title-with-icon">
                        <div class="svg-container">
                            {{-- @if(isset($tocArray)) --}}
                            <img class="img-svg" style="width: 1.85px; height: 1.85px;" src="data:image/svg+xml;base64,{{ base64_encode(getSVG('formation_long_method')) }}" alt="SVG Icon">
                            {{-- @endif --}}
                        </div>
                        <div class="title-container">
                            <p class="cell_title">Méthodes mobilisées</p>
                        </div>
                    </div>
                        <div class="cell_text">
                            <p>{!! $valuesArray['formation_long_method'] !!}</p>
                        </div>
                </div>
            </div>
        </div>
    @endif