<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\UserRight;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    public function run()
    {
        $commerciaux = [


            [
                'first_name' => 'Manoli',
                'last_name' => 'RAPOSO',
                'email' => 'manoli.raposo@formation-industries-ca.fr',
                'password' => 'Zx6Wp9Tl',
                'rights' => [
                    ['right' => 'CONTENT', 'right_level' => 'READ'],
                    ['right' => 'PRODUCT', 'right_level' => 'READ'],
                    ['right' => 'OFFER', 'right_level' => 'EDIT'],
                ],
            ],
            [
                'first_name' => 'Mélinda',
                'last_name' => 'ROYER',
                'email' => 'melinda.royer@formation-industries-ca.fr',
                'password' => 'aB7cX2dE',
                'rights' => [
                    ['right' => 'CONTENT', 'right_level' => 'READ'],
                    ['right' => 'PRODUCT', 'right_level' => 'READ'],
                    ['right' => 'OFFER', 'right_level' => 'EDIT'],
                ],
            ],
            [
                'first_name' => 'Mehdi',
                'last_name' => 'MIHOUBI',
                'email' => 'mehdi.mihoubi@formation-industries-ca.fr',
                'password' => 'fG8hJ3kL',
                'rights' => [
                    ['right' => 'CONTENT', 'right_level' => 'READ'],
                    ['right' => 'PRODUCT', 'right_level' => 'READ'],
                    ['right' => 'OFFER', 'right_level' => 'EDIT'],
                ],
            ],
            [
                'first_name' => 'Damien',
                'last_name' => 'GALLAND',
                'email' => 'damien.galland@formation-industries-ca.fr',
                'password' => 'mN9oP4qR',
                'rights' => [
                    ['right' => 'CONTENT', 'right_level' => 'READ'],
                    ['right' => 'PRODUCT', 'right_level' => 'READ'],
                    ['right' => 'OFFER', 'right_level' => 'EDIT'],
                ],
            ],
            [
                'first_name' => 'Mathilde',
                'last_name' => 'BENOIT-GIRGENTI',
                'email' => 'mathilde.benoit@formation-industries-ca.fr',
                'password' => 'sT5uV2wX',
                'rights' => [
                    ['right' => 'CONTENT', 'right_level' => 'READ'],
                    ['right' => 'PRODUCT', 'right_level' => 'READ'],
                    ['right' => 'OFFER', 'right_level' => 'EDIT'],
                ],
            ],
            [
                'first_name' => 'Sandrine',
                'last_name' => 'COLCY',
                'email' => 'sandrine.colcy@formation-industries-ca.fr',
                'password' => 'yZ1aB3cD',
                'rights' => [
                    ['right' => 'CONTENT', 'right_level' => 'READ'],
                    ['right' => 'PRODUCT', 'right_level' => 'READ'],
                    ['right' => 'OFFER', 'right_level' => 'EDIT'],
                ],
            ],
            [
                'first_name' => 'Emilie',
                'last_name' => 'BILLEY',
                'email' => 'emilie.billey@formation-industries-ca.fr',
                'password' => 'eF7gH4iJ',
                'rights' => [
                    ['right' => 'CONTENT', 'right_level' => 'READ'],
                    ['right' => 'PRODUCT', 'right_level' => 'READ'],
                    ['right' => 'OFFER', 'right_level' => 'EDIT'],
                ],
            ],
            [
                'first_name' => 'Victoria',
                'last_name' => 'LEJEUNE',
                'email' => 'victoria.lejeune@formation-industries-ca.fr',
                'password' => 'kL8mN5oP',
                'rights' => [
                    ['right' => 'CONTENT', 'right_level' => 'READ'],
                    ['right' => 'PRODUCT', 'right_level' => 'READ'],
                    ['right' => 'OFFER', 'right_level' => 'EDIT'],
                ],
            ],
            [
                'first_name' => 'Sophie',
                'last_name' => 'THIERCY',
                'email' => 'sophie.thiercy@formation-industries-ca.fr',
                'password' => 'qR6sT3uV',
                'rights' => [
                    ['right' => 'CONTENT', 'right_level' => 'READ'],
                    ['right' => 'PRODUCT', 'right_level' => 'READ'],
                    ['right' => 'OFFER', 'right_level' => 'EDIT'],
                ],
            ],
            [
                'first_name' => 'Damien',
                'last_name' => 'TUCCI',
                'email' => 'damien.tucci@formation-industries-ca.fr',
                'password' => 'wX7yZ2aB',
                'rights' => [
                    ['right' => 'CONTENT', 'right_level' => 'READ'],
                    ['right' => 'PRODUCT', 'right_level' => 'READ'],
                    ['right' => 'OFFER', 'right_level' => 'EDIT'],
                ],
            ],
            [
                'first_name' => 'Mélanie',
                'last_name' => 'NAVACCHIA',
                'email' => 'melanie.navacchia@formation-industries-ca.fr',
                'password' => 'cD8eF5gH',
                'rights' => [
                    ['right' => 'CONTENT', 'right_level' => 'READ'],
                    ['right' => 'PRODUCT', 'right_level' => 'READ'],
                    ['right' => 'OFFER', 'right_level' => 'EDIT'],
                ],
            ],
            [
                'first_name' => 'Margot',
                'last_name' => 'DEVIS',
                'email' => 'margot.devis@formation-industries-ca.fr',
                'password' => 'iJ9kL6mN',
                'rights' => [
                    ['right' => 'CONTENT', 'right_level' => 'READ'],
                    ['right' => 'PRODUCT', 'right_level' => 'READ'],
                    ['right' => 'OFFER', 'right_level' => 'EDIT'],
                ],
            ],
            [
                'first_name' => 'Jordan',
                'last_name' => 'KUNYS',
                'email' => 'jordan.kunys@formation-industries-ca.fr',
                'password' => 'oP7qR4sT',
                'rights' => [
                    ['right' => 'CONTENT', 'right_level' => 'READ'],
                    ['right' => 'PRODUCT', 'right_level' => 'READ'],
                    ['right' => 'OFFER', 'right_level' => 'EDIT'],
                ],
            ],
            [
                'first_name' => 'Fabien',
                'last_name' => 'URBES',
                'email' => 'fabien.urbes@formation-industries-ca.fr',
                'password' => 'uV6wX3yZ',
                'rights' => [
                    ['right' => 'CONTENT', 'right_level' => 'READ'],
                    ['right' => 'PRODUCT', 'right_level' => 'READ'],
                    ['right' => 'OFFER', 'right_level' => 'EDIT'],
                ],
            ],
            [
                'first_name' => 'Agnès',
                'last_name' => 'COLLIQUET',
                'email' => 'agnes.colliquet@formation-industries-ca.fr',
                'password' => 'aB7cD8eF',
                'rights' => [
                    ['right' => 'CONTENT', 'right_level' => 'READ'],
                    ['right' => 'PRODUCT', 'right_level' => 'READ'],
                    ['right' => 'OFFER', 'right_level' => 'EDIT'],
                ],
            ],
            [
                'first_name' => 'Caroline',
                'last_name' => 'VALLET',
                'email' => 'caroline.vallet@formation-industries-ca.fr',
                'password' => 'gH9iJ8kL',
                'rights' => [
                    ['right' => 'CONTENT', 'right_level' => 'READ'],
                    ['right' => 'PRODUCT', 'right_level' => 'READ'],
                    ['right' => 'OFFER', 'right_level' => 'EDIT'],
                ],
            ],
            [
                'first_name' => 'Annabelle',
                'last_name' => 'PASTOR',
                'email' => 'annabelle.pastor@formation-industries-ca.fr',
                'password' => 'mN7oP6qR',
                'rights' => [
                    ['right' => 'CONTENT', 'right_level' => 'READ'],
                    ['right' => 'PRODUCT', 'right_level' => 'READ'],
                    ['right' => 'OFFER', 'right_level' => 'EDIT'],
                ],
            ],
            [
                'first_name' => 'Romain',
                'last_name' => 'BRICOTEAU',
                'email' => 'romain.bricoteau@formation-industries-ca.fr',
                'password' => 'sT5uV4wX',
                'rights' => [
                    ['right' => 'CONTENT', 'right_level' => 'READ'],
                    ['right' => 'PRODUCT', 'right_level' => 'READ'],
                    ['right' => 'OFFER', 'right_level' => 'EDIT'],
                ],
            ],
            [
                'first_name' => 'Françoise',
                'last_name' => 'SIMEONE',
                'email' => 'francoise.simeone@formation-industries-ca.fr',
                'password' => 'yZ3aB5cD',
                'rights' => [
                    ['right' => 'CONTENT', 'right_level' => 'READ'],
                    ['right' => 'PRODUCT', 'right_level' => 'READ'],
                    ['right' => 'OFFER', 'right_level' => 'EDIT'],
                ],
            ],
            [
                'first_name' => 'Cyril',
                'last_name' => 'COLLARD',
                'email' => 'cyril.collard@formation-industries-ca.fr',
                'password' => 'eF9gH8iJ',
                'rights' => [
                    ['right' => 'CONTENT', 'right_level' => 'READ'],
                    ['right' => 'PRODUCT', 'right_level' => 'READ'],
                    ['right' => 'OFFER', 'right_level' => 'EDIT'],
                ],
            ],
            [
                'first_name' => 'Séverine',
                'last_name' => 'DEPINOY',
                'email' => 'severine.depinoy@formation-industries-ca.fr',
                'password' => 'kL7mN9oP',
                'rights' => [
                    ['right' => 'CONTENT', 'right_level' => 'READ'],
                    ['right' => 'PRODUCT', 'right_level' => 'READ'],
                    ['right' => 'OFFER', 'right_level' => 'EDIT'],
                ],
            ],
            [
                'first_name' => 'Salima',
                'last_name' => 'ADDA',
                'email' => 'salima.adda@formation-industries-ca.fr',
                'password' => 'qR5sT7uV',
                'rights' => [
                    ['right' => 'CONTENT', 'right_level' => 'READ'],
                    ['right' => 'PRODUCT', 'right_level' => 'READ'],
                    ['right' => 'OFFER', 'right_level' => 'EDIT'],
                ],
            ],
            [
                'first_name' => 'Julie',
                'last_name' => 'FERNANDEZ',
                'email' => 'julie.fernandez@formation-industries-ca.fr',
                'password' => 'wX9yZ5aB',
                'rights' => [
                    ['right' => 'CONTENT', 'right_level' => 'READ'],
                    ['right' => 'PRODUCT', 'right_level' => 'READ'],
                    ['right' => 'OFFER', 'right_level' => 'EDIT'],
                ],
            ],
            [
                'first_name' => 'Aude',
                'last_name' => 'ARESTIER',
                'email' => 'aude.arestier@formation-industries-ca.fr',
                'password' => 'cD7eF9gH',
                'rights' => [
                    ['right' => 'CONTENT', 'right_level' => 'READ'],
                    ['right' => 'PRODUCT', 'right_level' => 'READ'],
                    ['right' => 'OFFER', 'right_level' => 'EDIT'],
                ],
            ],
            [
                'first_name' => 'Patricia',
                'last_name' => 'ESTEVON',
                'email' => 'patricia.estevon@formation-industries-ca.fr',
                'password' => 'iJ8kL6mN',
                'rights' => [
                    ['right' => 'CONTENT', 'right_level' => 'READ'],
                    ['right' => 'PRODUCT', 'right_level' => 'READ'],
                    ['right' => 'OFFER', 'right_level' => 'EDIT'],
                ],
            ],
            [
                'first_name' => 'Romain',
                'last_name' => 'PETIT',
                'email' => 'romain.petit@formation-industries-ca.fr',
                'password' => 'oP7qR9sT',
                'rights' => [
                    ['right' => 'CONTENT', 'right_level' => 'READ'],
                    ['right' => 'PRODUCT', 'right_level' => 'READ'],
                    ['right' => 'OFFER', 'right_level' => 'EDIT'],
                ],
            ],
            [
                'first_name' => 'Sandrine',
                'last_name' => 'DELAN',
                'email' => 'sandrine.delan@formation-industries-ca.fr',
                'password' => 'pQ9rS8tU',
                'rights' => [
                    ['right' => 'CONTENT', 'right_level' => 'READ'],
                    ['right' => 'PRODUCT', 'right_level' => 'READ'],
                    ['right' => 'OFFER', 'right_level' => 'EDIT'],
                ],
            ],
            [
                'first_name' => 'Alexandre',
                'last_name' => 'ROBERT',
                'email' => 'alexandre.robert@formation-industries-ca.fr',
                'password' => 'uV6wX3yZ',
                'rights' => [
                    ['right' => 'CONTENT', 'right_level' => 'READ'],
                    ['right' => 'PRODUCT', 'right_level' => 'READ'],
                    ['right' => 'OFFER', 'right_level' => 'EDIT'],
                ],
            ],
            [
                'first_name' => 'Steven',
                'last_name' => 'BLOMBOU',
                'email' => 'steven.blombou@formation-industries-ca.fr',
                'password' => 'tU8vW7xY',
                'rights' => [
                    ['right' => 'CONTENT', 'right_level' => 'READ'],
                    ['right' => 'PRODUCT', 'right_level' => 'READ'],
                    ['right' => 'OFFER', 'right_level' => 'EDIT'],
                ],
            ],
            [
                'first_name' => 'Delphine',
                'last_name' => 'DANIAUD',
                'email' => 'delphine.daniaud@formation-industries-ca.fr',
                'password' => 'wX9yZ6aB',
                'rights' => [
                    ['right' => 'CONTENT', 'right_level' => 'READ'],
                    ['right' => 'PRODUCT', 'right_level' => 'READ'],
                    ['right' => 'OFFER', 'right_level' => 'EDIT'],
                ],
            ],
            [
                'first_name' => 'Patrice',
                'last_name' => 'AUTIER',
                'email' => 'patrice.autier@formation-industries-ca.fr',
                'password' => 'yZ3aB7cD',
                'rights' => [
                    ['right' => 'CONTENT', 'right_level' => 'READ'],
                    ['right' => 'PRODUCT', 'right_level' => 'READ'],
                    ['right' => 'OFFER', 'right_level' => 'EDIT'],
                ],
            ],
            [
                'first_name' => 'Lucie',
                'last_name' => 'JEANBLANC',
                'email' => 'lucie.jeanblanc@formation-industries-ca.fr',
                'password' => 'hK5mN7pQ',
                'rights' => [
                    ['right' => 'CONTENT', 'right_level' => 'READ'],
                    ['right' => 'PRODUCT', 'right_level' => 'READ'],
                    ['right' => 'OFFER', 'right_level' => 'EDIT'],
                ],
            ],

        ];

        $inges = [
            [
                'first_name' => 'Laeticia',
                'last_name' => 'LEANDRO',
                'email' => 'laeticia.leandro@agile.fr',
                'password' => 'Gx67X2kE',
                'rights' => [
                    ['right' => 'CONTENT', 'right_level' => 'EDIT'],
                    ['right' => 'PRODUCT', 'right_level' => 'EDIT'],
                    ['right' => 'OFFER', 'right_level' => 'EDIT'],
                ],
            ],
            [
                'first_name' => 'alexandre',
                'last_name' => 'derr',
                'email' => 'alexandre.derr@agile.fr',
                'password' => 'aRb5*4zHt2pD',
                'rights' => [
                    ['right' => 'CONTENT', 'right_level' => 'EDIT'],
                    ['right' => 'PRODUCT', 'right_level' => 'EDIT'],
                    ['right' => 'OFFER', 'right_level' => 'EDIT'],
                    ['right' => 'ADMIN', 'right_level' => 'EDIT'],
                    ['right' => 'EXPORT', 'right_level' => 'EDIT'],
                ],
            ],
            [
                'first_name' => 'jeremy',
                'last_name' => 'braem',
                'email' => 'jeremy.braem@agile.fr',
                'password' => 'xL@9t5HjNzQ3',
                'rights' => [
                    ['right' => 'CONTENT', 'right_level' => 'EDIT'],
                    ['right' => 'PRODUCT', 'right_level' => 'EDIT'],
                    ['right' => 'OFFER', 'right_level' => 'EDIT'],
                ],
            ],
            [
                'first_name' => 'catherine',
                'last_name' => 'bonvalot',
                'email' => 'catherine.bonvalot@agile.fr',
                'password' => '3aL9tX$sVr58',
                'rights' => [
                    ['right' => 'CONTENT', 'right_level' => 'EDIT'],
                    ['right' => 'PRODUCT', 'right_level' => 'EDIT'],
                    ['right' => 'OFFER', 'right_level' => 'EDIT'],
                ],
            ],
            [
                'first_name' => 'tony',
                'last_name' => 'vatry',
                'email' => 'tony.vatry@agile.fr',
                'password' => 'vQx!8uGr8pRf',
                'rights' => [
                    ['right' => 'CONTENT', 'right_level' => 'EDIT'],
                    ['right' => 'PRODUCT', 'right_level' => 'EDIT'],
                    ['right' => 'OFFER', 'right_level' => 'EDIT'],
                ],
            ],
            [
                'first_name' => 'loic',
                'last_name' => 'normand',
                'email' => 'loic.normand@agile.fr',
                'password' => 'zGf5yTx@qBwP',
                'rights' => [
                    ['right' => 'CONTENT', 'right_level' => 'EDIT'],
                    ['right' => 'PRODUCT', 'right_level' => 'EDIT'],
                    ['right' => 'OFFER', 'right_level' => 'EDIT'],
                ],
            ],
            [
                'first_name' => 'thibault',
                'last_name' => 'mercier',
                'email' => 'thibault.mercier@agile.fr',
                'password' => 'y4M!F9sT1qTb',
                'rights' => [
                    ['right' => 'CONTENT', 'right_level' => 'EDIT'],
                    ['right' => 'PRODUCT', 'right_level' => 'EDIT'],
                    ['right' => 'OFFER', 'right_level' => 'EDIT'],
                ],
            ],
            [
                'first_name' => 'pierre-jean',
                'last_name' => 'payer',
                'email' => 'pierre-jean.payer@agile.fr',
                'password' => 'uP6!hH$yVm9I',
                'rights' => [
                    ['right' => 'CONTENT', 'right_level' => 'EDIT'],
                    ['right' => 'PRODUCT', 'right_level' => 'EDIT'],
                    ['right' => 'OFFER', 'right_level' => 'EDIT'],
                ],
            ],
            [
                'first_name' => 'eric',
                'last_name' => 'frey',
                'email' => 'eric.frey@agile.fr',
                'password' => 'uV3!zGv7NpP5',
                'rights' => [
                    ['right' => 'CONTENT', 'right_level' => 'EDIT'],
                    ['right' => 'PRODUCT', 'right_level' => 'EDIT'],
                    ['right' => 'OFFER', 'right_level' => 'EDIT'],
                ],
            ],
            [
                'first_name' => 'sire',
                'last_name' => 'heathcliffe',
                'email' => 'sire.heathcliffe@agile.fr',
                'password' => 'oA2L8hNp1fD4',
                'rights' => [
                    ['right' => 'CONTENT', 'right_level' => 'EDIT'],
                    ['right' => 'PRODUCT', 'right_level' => 'EDIT'],
                    ['right' => 'OFFER', 'right_level' => 'EDIT'],
                ],
            ],

            [
                'first_name' => 'commercial',
                'last_name' => 'test',
                'email' => 'commercial.test@agile.fr',
                'password' => 'commercial',
                'rights' => [
                    ['right' => 'CONTENT', 'right_level' => 'READ'],
                    ['right' => 'PRODUCT', 'right_level' => 'READ'],
                    ['right' => 'OFFER', 'right_level' => 'EDIT'],
                ],
            ],
            [
                'first_name' => 'nolhan',
                'last_name' => 'gavel',
                'email' => 'nolhan.gavel@agile.fr',
                'password' => 'Bd5a6dPlmadZ',
                'rights' => [
                    ['right' => 'CONTENT', 'right_level' => 'READ'],
                    ['right' => 'PRODUCT', 'right_level' => 'READ'],
                    ['right' => 'OFFER', 'right_level' => 'EDIT'],
                ],
            ],
            [
                'first_name' => 'user1',
                'last_name' => 'user1',
                'email' => 'user1@agile.fr',
                'password' => 'Bd5a6dPlmadZ',
                'rights' => [
                    ['right' => 'CONTENT', 'right_level' => 'EDIT'],
                    ['right' => 'PRODUCT', 'right_level' => 'EDIT'],
                    ['right' => 'OFFER', 'right_level' => 'EDIT'],
                ],
            ],
            [
                'first_name' => 'user2',
                'last_name' => 'user2',
                'email' => 'user2@agile.fr',
                'password' => 'Jk8Lf3MnzTpX',
                'rights' => [
                    ['right' => 'CONTENT', 'right_level' => 'EDIT'],
                    ['right' => 'PRODUCT', 'right_level' => 'EDIT'],
                    ['right' => 'OFFER', 'right_level' => 'EDIT'],
                ],
            ],
            [
                'first_name' => 'user3',
                'last_name' => 'user3',
                'email' => 'user3@agile.fr',
                'password' => 'Pz5Kq8XdAmRt',
                'rights' => [
                    ['right' => 'CONTENT', 'right_level' => 'EDIT'],
                    ['right' => 'PRODUCT', 'right_level' => 'EDIT'],
                    ['right' => 'OFFER', 'right_level' => 'EDIT'],
                ],
            ],
            [
                'first_name' => 'user4',
                'last_name' => 'user4',
                'email' => 'user4@agile.fr',
                'password' => 'Lm2Nk5WpXyRz',
                'rights' => [
                    ['right' => 'CONTENT', 'right_level' => 'EDIT'],
                    ['right' => 'PRODUCT', 'right_level' => 'EDIT'],
                    ['right' => 'OFFER', 'right_level' => 'EDIT'],
                ],
            ],
            [
                'first_name' => 'user5',
                'last_name' => 'user5',
                'email' => 'user5@agile.fr',
                'password' => 'Qd6Lp9RmNzXy',
                'rights' => [
                    ['right' => 'CONTENT', 'right_level' => 'EDIT'],
                    ['right' => 'PRODUCT', 'right_level' => 'EDIT'],
                    ['right' => 'OFFER', 'right_level' => 'EDIT'],
                ],
            ],
            [
                'first_name' => 'user6',
                'last_name' => 'user6',
                'email' => 'user6@agile.fr',
                'password' => 'Rk4Jm7NpXqYz',
                'rights' => [
                    ['right' => 'CONTENT', 'right_level' => 'EDIT'],
                    ['right' => 'PRODUCT', 'right_level' => 'EDIT'],
                    ['right' => 'OFFER', 'right_level' => 'EDIT'],
                ],
            ],
            [
                'first_name' => 'user7',
                'last_name' => 'user7',
                'email' => 'user7@agile.fr',
                'password' => 'Xy6Kq8WpNzRt',
                'rights' => [
                    ['right' => 'CONTENT', 'right_level' => 'EDIT'],
                    ['right' => 'PRODUCT', 'right_level' => 'EDIT'],
                    ['right' => 'OFFER', 'right_level' => 'EDIT'],
                ],
            ],
            [
                'first_name' => 'user8',
                'last_name' => 'user8',
                'email' => 'user8@agile.fr',
                'password' => 'Wq9Lm3NzRtXy',
                'rights' => [
                    ['right' => 'CONTENT', 'right_level' => 'EDIT'],
                    ['right' => 'PRODUCT', 'right_level' => 'EDIT'],
                    ['right' => 'OFFER', 'right_level' => 'EDIT'],
                ],
            ],
        ];
        // dd('salut');
        $usersToAdd = array_merge($inges, $commerciaux);
        foreach ($usersToAdd as $user) {
            if ($user['first_name'] !== null) {
                if (!User::where('email', $user['email'])->exists()) {
                    User::updateOrInsert([
                        'first_name' => $user['first_name'],
                        'last_name' => $user['last_name'],
                        'email' => $user['email'],
                        'password' => Hash::make($user['password']),
                    ]);

                    $userInstance = User::where('email', '=', $user['email'])->first();

                    foreach ($user['rights'] as $right) {
                        if ($userInstance !== null) {
                            UserRight::updateOrInsert([
                                'user_id' => $userInstance->id,
                                'right' => $right['right'],
                                'right_level' => $right['right_level'],
                            ]);
                        }
                    }
                }
            }
        }
    }
}
