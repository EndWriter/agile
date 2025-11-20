<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;


use App\Mail\PasswordMail;
use App\Mail\SupportMail;
use App\Models\Config;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;
use Validator;
use DB;

class MailController extends Controller
{
    public function testSendMail(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'text' => 'required|string',
            'type' => 'required|string',
            'id' => 'required|int'
        ]);

        if ($validator->fails()) {
            return response()->json(
                [
                    'status' => 422,
                    'error' => $validator->errors()->first()
                ]
            );
        }
        $requestData = $validator->validate();
        $user = request()->user();
        $table = $requestData['type'];
        $query = DB::select("SELECT title FROM {$table} WHERE id = ?", [$requestData['id']]);
        $title = $query[0]->title;

        $findMail = Config::first()->educational_engineering_mail;
        $supportMail = null;

        if ($findMail !== null && !empty($findMail)) {
            $supportMail = $findMail;
        } else {
            return response()->json([
                'status' => 500,
                'message' => "Erreur, aucun email receveur n'est défini",
                'error' => "Erreur, aucun email receveur n'est défini"
            ]);
        }

        try {
            Mail::to($supportMail)
                ->send(new SupportMail($user, $requestData['text'], $title));
            return response()->json([
                'status' => 200,
                'message' => 'Mail bien envoyé',
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'status' => 500,
                'message' => 'Erreur lors de l\'envoi de l\'e-mail',
                'error' => $e->getMessage(),
            ]);
        }
    }

    public function sendMailToUser($user, $pass)
    {
        $userMail = $user->email;
        try {
            Mail::to($userMail)
                ->send(new PasswordMail($user, $pass));
            return response()->json([
                'status' => 200,
                'message' => 'Mail bien envoyé',
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'status' => 500,
                'message' => 'Erreur lors de l\'envoi de l\'e-mail',
                'error' => $e->getMessage(),
            ]);
        }
    }
}
