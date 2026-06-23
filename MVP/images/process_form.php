<?php
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    // 1. Collect form data
    $name    = htmlspecialchars($_POST['client_name']);
    $email   = htmlspecialchars($_POST['client_email']);
    $phone   = htmlspecialchars($_POST['client_phone']);
    $subject = htmlspecialchars($_POST['subject']);
    $message = htmlspecialchars($_POST['client_message']);

    // 2. Save to a file (optional)
    $file = fopen("contacts.txt", "a");
    fwrite($file, "Name: $name | Email: $email | Phone: $phone | Subject: $subject | Message: $message\n");
    fclose($file);

    // 3. Send to your email
    $to      = "kioochetu9330@gmail.com";
    $mail_subject = "New Contact Form Submission: $subject";
    $body    = "Name: $name\nEmail: $email\nPhone: $phone\nMessage:\n$message";
    $headers = "From: $email";

    mail($to, $mail_subject, $body, $headers);

    // 4. Show confirmation
    echo "Thank you, $name. Your message has been received!";
}
?>
