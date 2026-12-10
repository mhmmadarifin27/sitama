<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>@yield('title', 'SITAMA - PLN Indonesia Power')</title>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css">
    @stack('styles')
    <style>
        .sitama-alert {
            padding: 12px 16px;
            margin: 12px 24px;
            border-radius: 8px;
            font-family: sans-serif;
            font-size: 14px;
        }
        .sitama-alert-success {
            background: #d1fae5;
            color: #065f46;
            border: 1px solid #6ee7b7;
        }
        .sitama-alert-error {
            background: #fee2e2;
            color: #991b1b;
            border: 1px solid #fca5a5;
        }
    </style>
</head>
<body>
    @if(session('success'))
        <div class="sitama-alert sitama-alert-success">{{ session('success') }}</div>
    @endif
    @if($errors->any())
        <div class="sitama-alert sitama-alert-error">
            <ul style="margin:0; padding-left:18px;">
                @foreach($errors->all() as $error)
                    <li>{{ $error }}</li>
                @endforeach
            </ul>
        </div>
    @endif

    @yield('content')

    @stack('scripts')
</body>
</html>
