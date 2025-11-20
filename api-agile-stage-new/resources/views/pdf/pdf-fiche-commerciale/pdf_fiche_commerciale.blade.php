<!DOCTYPE html>
<html>
<head>
    <title>Page</title>
    <meta charset="utf-8"/>
    <link rel="stylesheet" href="../resources/css/reset.css">
    <link rel="stylesheet" href="../resources/css/pdf_product.css">
</head>
<body>
    <!-- Footer Section -->
    @include("pdf.pdf-fiche-commerciale.components.pdf-footer")
    {{-- Header Section --}}
    @include("pdf.pdf-fiche-commerciale.components.pdf-header")

    @foreach ($data['pages'] as $d)
        @if($d['type'] == "Free page 1")
            @php
                $img_height = 800;
            @endphp
            <div class="break-word w-4-5 py-6">
                <!-- Title Section -->
                @if (isset($d['page_title']) && $d['page_title'] !== "")
                    @php
                        $img_height = $img_height - 50
                    @endphp
                    <div class="break-word cadre bg-uimm-gray-1">
                        <p class="break-word main-title">{!! $d['page_title'] !!}</p>
                    </div>
                @endif
        
                @if ($d['type'] == 'Free page 1')
                    <div class="break-word type-1-container">
                @endif
        
                <!-- First Cadre -->
                @if ((isset($d['cadre_title_1']) && $d['cadre_title_1'] !== "") || isset($d['cadre_texte_1']) && $d['cadre_texte_1'] !== "")
                    @php
                        $img_height ="100%";
                    @endphp
                    <div class="break-word cadre bg-uimm-blue-4 mt-10">
                        @if (isset($d['cadre_title_1'])  && $d['cadre_title_1'] !== "")
                            <p class="break-word title"> {!! $d['cadre_title_1'] !!} </p>
                        @endif
                        @if (isset($d['cadre_texte_1']) && $d['cadre_texte_1'] !== "")
                            <div class="break-word cadre-text">
                                <p>{!! $d['cadre_texte_1'] !!}</p>
                            </div>
                        @endif
                    </div>
                @endif
                <!-- Second Cadre -->
                @if ((isset($d['cadre_title_2']) && $d['cadre_title_2'] !== "") || isset($d['cadre_texte_2']) && $d['cadre_texte_2'] !== "")
                    @php
                        $img_height = "100%";
                    @endphp
                    <div class="break-word cadre bg-uimm-blue-3 mt-10">
                        @if (isset($d['cadre_title_2'])  && $d['cadre_title_2'] !== "")
                            <p class="break-word title"> {!! $d['cadre_title_2']!!} </p>
                        @endif
                        @if (isset($d['cadre_texte_2']) && $d['cadre_texte_2'] !== "")
                        <div class="break-word cadre-text">
                        @if (isset($d['cadre_texte_2']['type']) && isset($d['cadre_texte_2']['content'])  && count($d['cadre_texte_2']['content']) > 0)
                            <ul>
                                @foreach ($d['cadre_texte_2']['content'] as $item)
                                    <li>{!! $item !!}</li>
                                @endforeach
                            </ul>
                        @else
                            <p>{!! $d['cadre_texte_2'] !!}</p>
                        @endif
                        </div>
                        @endif
                    </div>
                @endif

                @if ($d['type'] == "Free page 1")
                    </div>
                @endif
        
                @if (isset($d['image_source']))

                    @if ((isset($d['cadre_title_1']) && $d['cadre_title_1'] == "") && isset($d['cadre_texte_1']) && $d['cadre_texte_1'] == "")
                        
                        @if ((isset($d['cadre_title_2']) && $d['cadre_title_2'] == "") && isset($d['cadre_texte_2']) && $d['cadre_texte_2'] == "")
                            
                            @if ((isset($d['cadre_title_3']) && $d['cadre_title_3'] == "") && isset($d['cadre_texte_3']) && $d['cadre_texte_3'] == "")

                                {{-- Affichage de l'image le css pour la cadrer correctement dans le pdf --}}
                                @if($d['resize'] == true)

                                    {{-- Affichage de l'image de la page --}}
                                    <div class="break-word {{ ($img_height == 800 || $img_height == 750) ? 'image-section-page-1' : 'image-section' }}">
                    
                                        <img style="max-height:{{ $img_height }}px" src="{{ $d['image_source'] }}" />
                            
                                        @if (isset($d['legende_image_1']) && !empty($d['legende_image_1']) || isset($d['credit_image_1']) && !empty($d['credit_image_1']))
                            
                                            <div class="break-word credit-section">
                            
                                                @if (isset($d['legende_image_1']) && !empty($d['legende_image_1']))
                                                    <p class="break-word float-left">{!! $d['legende_image_1'] !!}</p>
                                                @endif
                            
                                                @if (isset($d['credit_image_1']) && !empty($d['credit_image_1']))
                                                    <p class="break-word float-right">{!! $d['credit_image_1'] !!}</p>
                                                @endif
                                                
                                            </div>  
                            
                                        @endif
                            
                                    </div>

                                @else

                                    {{-- Affichage de l'image de la page --}}
                                    <div class="break-word image-section-2">

                                        <img src="{{ $d['image_source'] }}" />

                                        @if (isset($d['legende_image_1']) && !empty($d['legende_image_1']) || isset($d['credit_image_1']) && !empty($d['credit_image_1']))

                                            <div class="break-word credit-section">

                                                @if (isset($d['legende_image_1']) && !empty($d['legende_image_1']))
                                                    <p class="break-word float-left">{!! $d['legende_image_1'] !!}</p>
                                                @endif

                                                @if (isset($d['credit_image_1']) && !empty($d['credit_image_1']))
                                                    <p class="break-word float-right">{!! $d['credit_image_1'] !!}</p>
                                                @endif
                                                
                                            </div>

                                        @endif

                                    </div>

                                @endif

                            @else

                                {{-- Affichage de l'image le css pour la cadrer correctement dans le pdf --}}
                                @if($d['resize'] == true)

                                    {{-- Affichage de l'image de la page --}}
                                    <div class="break-word image-section">

                                        <img src="{{ $d['image_source'] }}" />

                                        @if (isset($d['legende_image_1']) && !empty($d['legende_image_1']) || isset($d['credit_image_1']) && !empty($d['credit_image_1']))

                                            <div class="break-word credit-section">

                                                @if (isset($d['legende_image_1']) && !empty($d['legende_image_1']))
                                                    <p class="break-word float-left">{!! $d['legende_image_1'] !!}</p>
                                                @endif

                                                @if (isset($d['credit_image_1']) && !empty($d['credit_image_1']))
                                                    <p class="break-word float-right">{!! $d['credit_image_1'] !!}</p>
                                                @endif
                                                
                                            </div>

                                        @endif

                                    </div>

                                @else

                                    {{-- Affichage de l'image de la page --}}
                                    <div class="break-word image-section-2">

                                        <img src="{{ $d['image_source'] }}" />

                                        @if (isset($d['legende_image_1']) && !empty($d['legende_image_1']) || isset($d['credit_image_1']) && !empty($d['credit_image_1']))

                                            <div class="break-word credit-section">

                                                @if (isset($d['legende_image_1']) && !empty($d['legende_image_1']))
                                                    <p class="break-word float-left">{!! $d['legende_image_1'] !!}</p>
                                                @endif

                                                @if (isset($d['credit_image_1']) && !empty($d['credit_image_1']))
                                                    <p class="break-word float-right">{!! $d['credit_image_1'] !!}</p>
                                                @endif
                                                
                                            </div>

                                        @endif

                                    </div>

                                @endif
                                
                            @endif

                        @else
                            {{-- Affichage de l'image le css pour la cadrer correctement dans le pdf --}}
                            @if($d['resize'] == true)

                                {{-- Affichage de l'image de la page --}}
                                <div class="break-word image-section">

                                    <img src="{{ $d['image_source'] }}" />

                                    @if (isset($d['legende_image_1']) && !empty($d['legende_image_1']) || isset($d['credit_image_1']) && !empty($d['credit_image_1']))

                                        <div class="break-word credit-section">

                                            @if (isset($d['legende_image_1']) && !empty($d['legende_image_1']))
                                                <p class="break-word float-left">{!! $d['legende_image_1'] !!}</p>
                                            @endif

                                            @if (isset($d['credit_image_1']) && !empty($d['credit_image_1']))
                                                <p class="break-word float-right">{!! $d['credit_image_1'] !!}</p>
                                            @endif
                                            
                                        </div>

                                    @endif

                                </div>

                            @else

                                {{-- Affichage de l'image de la page --}}
                                <div class="break-word image-section-2">

                                    <img src="{{ $d['image_source'] }}" />

                                    @if (isset($d['legende_image_1']) && !empty($d['legende_image_1']) || isset($d['credit_image_1']) && !empty($d['credit_image_1']))

                                        <div class="break-word credit-section">

                                            @if (isset($d['legende_image_1']) && !empty($d['legende_image_1']))
                                                <p class="break-word float-left">{!! $d['legende_image_1'] !!}</p>
                                            @endif

                                            @if (isset($d['credit_image_1']) && !empty($d['credit_image_1']))
                                                <p class="break-word float-right">{!! $d['credit_image_1'] !!}</p>
                                            @endif
                                            
                                        </div>

                                    @endif

                                </div>

                            @endif

                        @endif

                    @else

                        {{-- Affichage de l'image le css pour la cadrer correctement dans le pdf --}}
                        @if($d['resize'] == true)

                            {{-- Affichage de l'image de la page --}}
                            <div class="break-word image-section">

                                <img src="{{ $d['image_source'] }}" />

                                @if (isset($d['legende_image_1']) && !empty($d['legende_image_1']) || isset($d['credit_image_1']) && !empty($d['credit_image_1']))

                                    <div class="break-word credit-section">

                                        @if (isset($d['legende_image_1']) && !empty($d['legende_image_1']))
                                            <p class="break-word float-left">{!! $d['legende_image_1'] !!}</p>
                                        @endif

                                        @if (isset($d['credit_image_1']) && !empty($d['credit_image_1']))
                                            <p class="break-word float-right">{!! $d['credit_image_1'] !!}</p>
                                        @endif
                                        
                                    </div>

                                @endif

                            </div>

                        @else

                            {{-- Affichage de l'image de la page --}}
                            <div class="break-word image-section-2">

                                <img src="{{ $d['image_source'] }}" />

                                @if (isset($d['legende_image_1']) && !empty($d['legende_image_1']) || isset($d['credit_image_1']) && !empty($d['credit_image_1']))

                                    <div class="break-word credit-section">

                                        @if (isset($d['legende_image_1']) && !empty($d['legende_image_1']))
                                            <p class="break-word float-left">{!! $d['legende_image_1'] !!}</p>
                                        @endif

                                        @if (isset($d['credit_image_1']) && !empty($d['credit_image_1']))
                                            <p class="break-word float-right">{!! $d['credit_image_1'] !!}</p>
                                        @endif
                                        
                                    </div>

                                @endif

                            </div>

                        @endif
                        
                    @endif

                @endif
        
                <!-- Third Cadre -->
                @if ((isset($d['cadre_title_3']) && $d['cadre_title_3'] !== "") || isset($d['cadre_texte_3']) && $d['cadre_texte_3'] !== "")
                    <div class="break-word cadre-white mt-10">
                        @if (isset($d['cadre_title_3'])  && $d['cadre_title_3'] !== "")
                            <p class="break-word title text-uimm-blue-3"> {!! $d['cadre_title_3']!!} </p>
                        @endif
                        @if (isset($d['cadre_texte_3']) && $d['cadre_texte_3'] !== "")
                            <div class="break-word cadre-text text-uimm-blue-3">
                                <div class="break-word text">{!! $d['cadre_texte_3'] !!}</div>
                            </div>
                        @endif
                    </div>
                @endif
            </div> 
        @endif
    
        @if($d['type'] == "Free page 2")
            <div class="break-word w-4-5 py-6">
                @include("pdf.pdf-fiche-commerciale.components.pdf-header")
                <!-- Title Section -->
                @if (isset($d['page_title']) && $d['page_title'] !== "")
                    <div class="break-word cadre bg-uimm-gray-1">
                        <p class="break-word main-title">{!!$d['page_title']!!}</p>
                    </div>
                @endif
                {{-- Row Cadre --}}
                <div class="break-word cadre-row">
                    <!-- First Cadre -->
                    @if ((isset($d['cadre_title_1']) && $d['cadre_title_1'] !== "") || isset($d['cadre_texte_1']) && $d['cadre_texte_1'] !== "")
                    <div class="break-word cadre-cell bg-uimm-blue-4 mt-10">
                        @if (isset($d['cadre_title_1'])  && $d['cadre_title_1'] !== "")
                            <p class="break-word title"> {!! $d['cadre_title_1']!!} </p>
                        @endif

                        @if (isset($d['cadre_texte_1']) && $d['cadre_texte_1'] !== "")
                            <div class="break-word cadre-text">
                                <p>{!! $d['cadre_texte_1'] !!}</p>
                            </div>
                        @endif
                    </div>
                    @endif

                    <!-- Second Cadre -->
                    @if ((isset($d['cadre_title_2']) && $d['cadre_title_2'] !== "") || isset($d['cadre_texte_2']) && $d['cadre_texte_2'] !== "")
                    <div class="break-word cadre-cell bg-uimm-blue-3">
                        @if (isset($d['cadre_title_2'])  && $d['cadre_title_2'] !== "")
                            <p class="break-word title"> {!! $d['cadre_title_2']!!} </p>
                        @endif

                        @if (isset($d['cadre_texte_2']) && $d['cadre_texte_2'] !== "")
                            <div class="break-word cadre-text">
                                <div class="break-word ">{!! $d['cadre_texte_2'] !!}</div>
                            </div>
                        @endif
                    </div>
                    @endif
                </div>

                {{-- Affichage de l'image le css pour la cadrer correctement dans le pdf --}}
                @if($d['resize'] == true)

                    {{-- Affichage de l'image de la page --}}
                    @if (isset($d['image_source']))
                        <!-- Image Section -->
                        <div class="break-word image-section">
                            <img src="{{ $d['image_source'] }}" />
                            @if (isset($d['legende_image_1']))
                                <div class="break-word credit-section">
                                    <p class="break-word float-left">{!! $d['legende_image_1'] !!}</p>
                                    <p class="break-word float-right">{!! $d['credit_image_1'] !!}</p>
                                </div>  
                            @endif
                        </div>
                    @endif

                @else

                    @if (isset($d['image_source']))
                        <!-- Image Section -->
                        <div class="break-word image-section-2">
                            <img src="{{ $d['image_source'] }}" />
                            @if (isset($d['legende_image_1']))
                                <div class="break-word credit-section">
                                    <p class="break-word float-left">{!! $d['legende_image_1'] !!}</p>
                                    <p class="break-word float-right">{!! $d['credit_image_1'] !!}</p>
                                </div>  
                            @endif
                        </div>
                    @endif

                @endif

                <!-- Third Cadre -->
                @if ((isset($d['cadre_title_3']) && $d['cadre_title_3'] !== "") || isset($d['cadre_texte_3']) && $d['cadre_texte_3'] !== "")
                    <div class="break-word cadre-white">
                        @if (isset($d['cadre_title_3'])  && $d['cadre_title_3'] !== "")
                            <p class="break-word title text-uimm-blue-3"> {!! $d['cadre_title_3']!!} </p>
                        @endif

                        @if (isset($d['cadre_texte_3']) && $d['cadre_texte_3'] !== "")
                            <div class="break-word cadre-text text-uimm-blue-3">
                                <div class="break-word text-uimm-blue-3">{!! $d['cadre_texte_3'] !!}</div>
                            </div>
                        @endif
                    </div>
                @endif
            </div> 
        @endif

        @if($d['type'] == "Free page 3")
            <div class="break-word w-4-5 py-6">
                @include("pdf.pdf-fiche-commerciale.components.pdf-header")
                <!-- Title Section -->
                @if (isset($d['page_title']) && $d['page_title'] !== "")
                    <div class="break-word cadre bg-uimm-gray-1">
                        <p class="break-word main-title">{!! $d['page_title'] !!}</p>
                    </div>
                @endif

                <!-- First Cadre -->
                @if ((isset($d['cadre_title_1']) && $d['cadre_title_1'] !== "") || isset($d['cadre_texte_1']) && $d['cadre_texte_1'] !== "")
                    <div class="break-word cadre bg-uimm-blue-4 mt-10">
                        @if (isset($d['cadre_title_1'])  && $d['cadre_title_1'] !== "")
                            <p class="break-word title"> {!! $d['cadre_title_1']!!} </p>
                        @endif

                        @if (isset($d['cadre_texte_1']) && $d['cadre_texte_1'] !== "")
                            <div class="break-word cadre-text">
                                <p>{!! $d['cadre_texte_1'] !!}</p>
                            </div>
                        @endif
                    </div>
                @endif
        
                <!-- Second Cadre -->
                @if ((isset($d['cadre_title_2']) && $d['cadre_title_2'] !== "") || isset($d['cadre_texte_2']) && $d['cadre_texte_2'] !== "")
                    <div class="break-word cadre-white mt-10">
                        @if (isset($d['cadre_title_2'])  && $d['cadre_title_2'] !== "")
                            <p class="break-word title text-uimm-blue-3"> {!! $d['cadre_title_2']!!} </p>
                        @endif

                        @if (isset($d['cadre_texte_2']) && $d['cadre_texte_2'] !== "")
                            <div class="break-word cadre-text">
                                <div class="break-word text-uimm-blue-3">{!! $d['cadre_texte_2'] !!}</div>
                            </div>
                        @endif
                    </div>
                @endif
                @for ($i = 3; $i < 7; $i++)

                    @php
                        $imageKey = 'image_source_' . $i;
                        $textKey = 'cadre_texte_' . $i;
                    @endphp

                    @if (isset($d[$textKey]) && !empty($d[$textKey]))

                        <div class="break-word little-image-section mt-10">

                            @if (isset($d[$imageKey]) && !empty($d[$imageKey]))

                                {{-- Affichage des images et du texte --}}
                                <div class="little-image-section-img-container">
                                    <img src="{{ $d[$imageKey] }}" />
                                </div>
                                    
                            @endif

                            <div class="break-word little-image-section-text">
                                {!! $d[$textKey] !!}
                            </div>

                        </div>
                            
                    @endif

                @endfor
            </div> 
        @endif

        @if($d['type'] == "Free page 4")
            @php
                $img_height = 800;
            @endphp
            <div class="break-word w-4-5 py-6">
                <!-- Title Section -->
                @if (isset($d['page_title']) && $d['page_title'] !== "")
                    @php
                        $img_height = $img_height - 50
                    @endphp
                    <div class="break-word cadre bg-uimm-gray-1">
                        <p class="break-word main-title">{!! $d['page_title'] !!}</p>
                    </div>
                @endif
        
                @if (isset($d['image_source']))
                    {{-- Affichage de l'image de la page --}}
                    <div class="break-word image-section-page-1">
    
                        <img style="max-height:{{ $img_height }}px" src="{{ $d['image_source'] }}" />
            
                        @if (isset($d['legende_image']) && !empty($d['legende_image']) || isset($d['credit_image']) && !empty($d['credit_image']))
            
                            <div class="break-word credit-section">
            
                                @if (isset($d['legende_image']) && !empty($d['legende_image']))
                                    <p class="break-word float-left">{!! $d['legende_image'] !!}</p>
                                @endif
            
                                @if (isset($d['credit_image']) && !empty($d['credit_image']))
                                    <p class="break-word float-right">{!! $d['credit_image'] !!}</p>
                                @endif
                                
                            </div>  
            
                        @endif
            
                    </div>
                        
                @endif
        
            </div> 
        @endif
    
        @if (!$loop->last)
            <!-- Page Break -->
            <div class="break-word page-break"></div>
        @endif
    @endforeach
    
</body>
</html>