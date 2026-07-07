@extends('layouts.app')
@section('title', 'Dashboard')
@section('content')
    <h1 class="text-2xl font-bold mb-4">Test endpoints</h1>
    <div class="space-x-2 mb-4">
        <button onclick="testMe()" class="bg-blue-600 text-white px-3 py-1 rounded">GET /me</button>
        <button onclick="logout()" class="bg-red-600 text-white px-3 py-1 rounded">Logout</button>
    </div>
    <pre id="out" class="bg-gray-900 text-green-400 p-3 rounded text-xs overflow-auto"></pre>

    @push('scripts')
        <script>
            const token = localStorage.getItem('token');
            const out = document.getElementById('out');
            async function call(path, method = 'GET', body = null) {
                const res = await fetch(`${window.API_URL}${path}`, {
                    method,
                    headers: {
                        'Authorization': `Bearer ${token}`,
                        'Accept': 'application/json',
                        'Content-Type': 'application/json'
                    },
                    body: body ? JSON.stringify(body) : null
                });
                out.textContent = `${method} ${path}\nStatus: ${res.status}\n\n` + JSON.stringify(await res.json(), null,
                    2);
            }

            function testMe() {
                call('/me');
            }
            async function logout() {
                await call('/logout', 'POST');
                localStorage.removeItem('token');
                location = '/';
            }
        </script>
    @endpush
@endsection
