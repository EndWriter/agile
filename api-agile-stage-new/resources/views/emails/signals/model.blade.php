@extends('emails._template')

@section('content')
    <table role="presentation">
        @include('emails._modules.title', ['text' => 'Demande de modification'])
        <tbody>
        <tr>
            <td class="pc-cta-text pc-fb-font"
                style="font-family: 'Inter', Helvetica, Arial, sans-serif; font-size: 14px; font-weight: 300; line-height: 28px; color: #1e1e1e;">
                <div >
                    Une erreur à été signalé sur l'élément suivant : 
                </div>
                <h3>
                    {{ $title }}
                </h3>
                <div style="font-size: 18px; display:block;">
                    <i>Message lié :</i> <br>
                    <p style="font-size: 16px;">{{ $text }}</p>
                </div>
                <p style="display:inline-block;text-transform: capitalize;">
                    <i>Émetteur : </i>{{$lastname}} {{$firstname}}
                </p>
            </td>
        </tr>
        </tbody>
    </table>
@stop
