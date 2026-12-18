<?php
// Skopiuj jako kontakt-config.php (na serwerze, NIE w repozytorium) i uzupełnij.
// `from` musi być skrzynką w domenie strony założoną w panelu home.pl,
// inaczej wiadomości trafią do spamu albo zostaną odrzucone.
return [
    'to' => 'kontakt@oleastudio.pl',        // gdzie trafiają zgłoszenia
    'from' => 'formularz@oleastudio.pl',    // nadawca (skrzynka w home.pl)
    'from_name' => 'Olea Studio',
    'site' => 'https://oleastudio.pl',
    'min_seconds' => 4,                     // szybsze wysłanie = bot
    'max_per_hour' => 5,                    // limit zgłoszeń z jednego IP
    'salt' => 'zmien-na-losowy-ciag',       // do anonimizacji IP w limicie
];
