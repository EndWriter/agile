@extends('emails._template')

@section('content')
    <table role="presentation">
        @include('emails._modules.title', ['text' => 'Bienvenue sur Agile !'])

        <tbody>
        <tr>
            <td class="pc-cta-text pc-fb-font"
                style="font-family: 'Inter', Helvetica, Arial, sans-serif; font-size: 14px; font-weight: 300; line-height: 28px; color: #1e1e1e;">
                <div style="margin-bottom: 16px;">
                    Votre compte Agile a bien été créé ! 🎉 <br>
                    Voici vos informations de connexion :
                </div>
                <div style="padding: 12px; background: #f4f4f4; border-radius: 8px; text-align: center; margin-bottom: 16px; width: 500px;">
                    <strong style="font-size: 18px; color: #333;">Email :</strong> <br>
                    <span style="font-size: 20px; font-weight: bold; color: #007bff;">{{ $email }}</span><br>

                    <strong style="font-size: 18px; color: #333;">Mot de passe :</strong> <br>
                    <span style="font-size: 20px; font-weight: bold; color: #007bff;">{{ $password }}</span>
                </div>
                <div style="text-align:center; margin: auto;">Pour votre première connexion, merci de vous rendre à l'adresse suivante : <a href="https://catalogue.formation-industries-ca.fr/" target="_blank" style="text-align:center; margin: auto;">https://catalogue.formation-industries-ca.fr/</a></div>
            </td>
        </tr>
        </tbody>
    </table>
@stop
