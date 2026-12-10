@extends('layouts.app')

@section('title', $title)

@section('content')
<div style="font-family: sans-serif; max-width: 900px; margin: 0 auto; padding: 24px;">
    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
        <h2 style="margin: 0;">{{ $title }}</h2>
        <a href="{{ route('dashboard.admin') }}" style="color: #2563eb; text-decoration: none;">&larr; Kembali ke Dashboard</a>
    </div>

    <form method="POST" action="{{ route('admin.users.store', ['type' => $type]) }}" style="display: flex; gap: 10px; margin-bottom: 20px; background: #f8fafc; padding: 16px; border-radius: 8px; border: 1px solid #e2e8f0;">
        @csrf
        <input type="text" name="Nama" placeholder="Nama" required style="padding: 8px; flex: 1;">
        <input type="text" name="Username" placeholder="Username" required style="padding: 8px; flex: 1;">
        <input type="text" name="Password" placeholder="Password" required style="padding: 8px; flex: 1;">
        <button type="submit" style="padding: 8px 16px; background: #2563eb; color: #fff; border: none; border-radius: 6px; cursor: pointer;">Tambah</button>
    </form>

    <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
        <thead>
            <tr style="background: #f1f5f9; text-align: left;">
                <th style="padding: 10px; border: 1px solid #cbd5e1;">ID</th>
                <th style="padding: 10px; border: 1px solid #cbd5e1;">Nama</th>
                <th style="padding: 10px; border: 1px solid #cbd5e1;">Username</th>
                <th style="padding: 10px; border: 1px solid #cbd5e1;">Aksi</th>
            </tr>
        </thead>
        <tbody>
            @foreach($users as $user)
                <tr>
                    <td style="padding: 10px; border: 1px solid #cbd5e1;">{{ $user->Id_User }}</td>
                    <td style="padding: 10px; border: 1px solid #cbd5e1;">{{ $user->Nama }}</td>
                    <td style="padding: 10px; border: 1px solid #cbd5e1;">{{ $user->Username }}</td>
                    <td style="padding: 10px; border: 1px solid #cbd5e1;">
                        <form method="POST" action="{{ route('admin.users.destroy', ['type' => $type, 'id' => $user->Id_User]) }}">
                            @csrf
                            @method('DELETE')
                            <button type="submit" style="padding: 6px 10px; background: #ef4444; color: #fff; border: none; border-radius: 4px; cursor: pointer;">Hapus</button>
                        </form>
                    </td>
                </tr>
            @endforeach
        </tbody>
    </table>
</div>
@endsection
