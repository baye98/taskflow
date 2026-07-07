@extends('layouts.app')
@section('title', 'Connexion')
@section('content')
    <h1 class="text-2xl font-bold mb-6">Connexion</h1>
    <form id="login-form" class="space-y-4">
        <input type="email" name="email" placeholder="Email" required class="w-full border p-2 rounded">
        <input type="password" name="password" placeholder="Mot de passe" required class="w-full border p-2 rounded">
        <button class="w-full bg-blue-600 text-white p-2 rounded">Se connecter</button>
        <p id="msg" class="text-red-600 text-sm"></p>
    </form>
    <p class="mt-4 text-sm">Pas de compte ? <a href="/register" class="text-blue-600">S'inscrire</a></p>

    @push('scripts')
        <script>
            document.getElementById('login-form').addEventListener('submit', async (e) => {
                e.preventDefault();
                const data = Object.fromEntries(new FormData(e.target));
                const res = await fetch(`${window.API_URL}/login`, {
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
                    document.getElementById('msg').textContent = json.message || 'Erreur';
                }
            });
        </script>
    @endpush
@endsection
