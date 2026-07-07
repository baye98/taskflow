@extends('layouts.app')
@section('title', 'Inscription')
@section('content')
    <h1 class="text-2xl font-bold mb-6">Inscription</h1>
    <form id="register-form" class="space-y-4">
        <input type="text" name="name" placeholder="Nom" required class="w-full border p-2 rounded">
        <input type="email" name="email" placeholder="Email" required class="w-full border p-2 rounded">
        <input type="password" name="password" placeholder="Mot de passe" required class="w-full border p-2 rounded">
        <input type="password" name="password_confirmation" placeholder="Confirmer" required
            class="w-full border p-2 rounded">
        <button class="w-full bg-green-600 text-white p-2 rounded">Créer un compte</button>
        <p id="msg" class="text-red-600 text-sm"></p>
    </form>
    <p class="mt-4 text-sm">Déjà inscrit ? <a href="/" class="text-blue-600">Se connecter</a></p>

    @push('scripts')
        <script>
            document.getElementById('register-form').addEventListener('submit', async (e) => {
                e.preventDefault();
                const data = Object.fromEntries(new FormData(e.target));
                const res = await fetch(`${window.API_URL}/register`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json'
                    },
                    body: JSON.stringify(data)
                });
                const json = await res.json();
                if (res.ok) {
                    localStorage.setItem('token', json.token);
                    window.location = '/dashboard';
                } else {
                    document.getElementById('msg').textContent = JSON.stringify(json.errors || json.message);
                }
            });
        </script>
    @endpush
@endsection
