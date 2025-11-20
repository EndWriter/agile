@extends('emails._template')
@section('preview')
    Pour finaliser la connexion à votre compte {{$app_name}}, saisissez le code de confirmation suivant :
@stop
@section('content')
    <table role="presentation">
        @include('emails._modules.title', ['text' => 'Votre code de confirmation'])
        <tbody>
        <tr>
            <td class="pc-cta-text pc-fb-font"
                style="font-family: 'Inter', Helvetica, Arial, sans-serif; font-size: 14px; font-weight: 300; line-height: 28px; color: #1e1e1e; text-align: center">
                <div style="text-align: left;">
                    Bonjour {{$lastname}} {{$firstname}},<br>Pour finaliser la connexion à votre
                    compte {{$app_name}}, saisissez le code de confirmation suivant :
                    <br>
                </div>
                <h1><strong>{{$code}}<br></strong></h1>
            </td>
        </tr>
        @include('emails._modules.secure-alert')
        </tbody>
    </table>
@stop
