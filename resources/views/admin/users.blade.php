@extends('layouts.dashboard')

@section('title', $title)
@section('page_title', $title)
@section('page_subtitle', 'Tambah dan kelola akun petugas SITAMA')

@section('content')
    <div class="panel-card">
        <div class="panel-header">
            <div class="panel-title"><i class="fas fa-user-plus"></i> Tambah Akun Baru</div>
            <a href="{{ route('dashboard.admin') }}" class="btn btn-outline btn-sm">
                <i class="fas fa-arrow-left"></i> Kembali ke Overview
            </a>
        </div>
        <div class="panel-body">
            <form method="POST" action="{{ route('admin.users.store', ['type' => $type]) }}" class="form-inline-bar">
                @csrf
                <input type="text" name="Nama" placeholder="Nama Lengkap" required class="form-control" style="flex: 1; min-width: 180px;">
                <input type="text" name="Username" placeholder="Username" required class="form-control" style="flex: 1; min-width: 160px;">
                <input type="password" name="Password" placeholder="Password" required class="form-control" style="flex: 1; min-width: 160px;">
                <button type="submit" class="btn btn-primary">
                    <i class="fas fa-plus"></i> Tambah Petugas
                </button>
            </form>
        </div>
    </div>

    <div class="panel-card">
        <div class="panel-header">
            <div class="panel-title"><i class="fas fa-users"></i> Daftar {{ $title }}</div>
        </div>
        <div class="table-responsive">
            @if($users->isEmpty())
                <div class="empty-state">
                    <i class="fas fa-users"></i>
                    Belum ada akun petugas terdaftar.
                </div>
            @else
                <table class="data-table">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Nama</th>
                            <th>Username</th>
                            <th style="width: 120px;">Aksi</th>
                        </tr>
                    </thead>
                    <tbody>
                        @foreach($users as $user)
                            <tr>
                                <td>#{{ $user->Id_User }}</td>
                                <td class="td-primary">{{ $user->Nama }}</td>
                                <td>{{ $user->Username }}</td>
                                <td>
                                    <form method="POST" action="{{ route('admin.users.destroy', ['type' => $type, 'id' => $user->Id_User]) }}">
                                        @csrf
                                        @method('DELETE')
                                        <button type="submit" class="btn btn-danger btn-sm">
                                            <i class="fas fa-trash"></i> Hapus
                                        </button>
                                    </form>
                                </td>
                            </tr>
                        @endforeach
                    </tbody>
                </table>
            @endif
        </div>
    </div>
@endsection
