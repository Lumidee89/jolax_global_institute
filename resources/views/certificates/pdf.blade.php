<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <style>
        body { font-family: 'Helvetica', sans-serif; color: #172a5e; margin: 0; padding: 0; }
        .frame { border: 3px solid #172a5e; padding: 40px; margin: 20px; text-align: center; }
        .eyebrow { letter-spacing: 4px; font-size: 11px; color: #bf5a0c; font-weight: bold; text-transform: uppercase; }
        .institution { font-size: 22px; font-weight: bold; margin-top: 6px; }
        .title { font-size: 16px; margin-top: 30px; color: #555; }
        .name { font-size: 32px; font-weight: bold; margin-top: 10px; border-bottom: 1px solid #ccc; display: inline-block; padding-bottom: 8px; }
        .course { font-size: 22px; font-weight: bold; margin-top: 24px; color: #172a5e; }
        .meta { margin-top: 40px; font-size: 11px; color: #555; }
        .footer { margin-top: 50px; display: block; width: 100%; }
        .sig { display: inline-block; width: 45%; font-size: 11px; border-top: 1px solid #333; padding-top: 6px; margin: 0 2%; }
    </style>
</head>
<body>
    <div class="frame">
        <p class="eyebrow">Certificate of Completion</p>
        <p class="institution">Jolax Global Leadership Centre</p>

        <p class="title">This is to certify that</p>
        <p class="name">{{ $learnerName }}</p>

        <p class="title">has successfully completed the requirements for</p>
        <p class="course">{{ $courseTitle }}</p>

        <p class="meta">
            Certificate No. {{ $certificate->certificate_number }} &nbsp;&bull;&nbsp;
            Issued {{ $issuedAt->format('F j, Y') }} &nbsp;&bull;&nbsp;
            Verify at verify.jglc.example/{{ $certificate->verification_code }}
        </p>

        <div class="footer">
            <span class="sig">Yemi Adebanjo<br>Founder &amp; Executive Chairman</span>
            <span class="sig">Office of the Registrar<br>Jolax Global Leadership Centre</span>
        </div>
    </div>
</body>
</html>
