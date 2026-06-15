<?php

declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
    exit;
}

function loadEnvFile(string $path): array
{
    if (!is_file($path)) {
        return [];
    }

    $lines = file($path, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);
    if ($lines === false) {
        return [];
    }

    $vars = [];
    foreach ($lines as $line) {
        $trimmed = trim($line);
        if ($trimmed === '' || str_starts_with($trimmed, '#')) {
            continue;
        }

        $parts = explode('=', $trimmed, 2);
        if (count($parts) !== 2) {
            continue;
        }

        $key = trim($parts[0]);
        $value = trim($parts[1]);

        if ($value !== '' && (
            (str_starts_with($value, '"') && str_ends_with($value, '"')) ||
            (str_starts_with($value, "'") && str_ends_with($value, "'"))
        )) {
            $value = substr($value, 1, -1);
        }

        $vars[$key] = $value;
    }

    return $vars;
}

function getEnvValue(string $key, array $env, string $fallback = ''): string
{
    $value = $_ENV[$key] ?? $_SERVER[$key] ?? getenv($key);
    if (is_string($value) && $value !== '') {
        return $value;
    }

    return isset($env[$key]) ? (string) $env[$key] : $fallback;
}

$env = loadEnvFile(__DIR__ . DIRECTORY_SEPARATOR . '.env');
$apiKey = trim(getEnvValue('OPENAI_API_KEY', $env));
$modelFallback = trim(getEnvValue('OPENAI_MODEL', $env, 'gpt-4.1-mini'));

if ($apiKey === '') {
    http_response_code(500);
    echo json_encode(['error' => 'OPENAI_API_KEY belum dikonfigurasi di server']);
    exit;
}

$rawBody = file_get_contents('php://input');
$payload = json_decode($rawBody ?: '', true);

if (!is_array($payload)) {
    http_response_code(400);
    echo json_encode(['error' => 'Body JSON tidak valid']);
    exit;
}

$theme = trim((string) ($payload['theme'] ?? ''));
$model = trim((string) ($payload['model'] ?? '')) ?: $modelFallback;

if ($theme === '') {
    http_response_code(400);
    echo json_encode(['error' => 'Theme wajib diisi']);
    exit;
}

$requestBody = [
    'model' => $model,
    'input' => [
        [
            'role' => 'system',
            'content' => 'Kamu hanya membalas objek JSON valid.'
        ],
        [
            'role' => 'user',
            'content' => buildThemePrompt($theme)
        ]
    ]
];

function buildThemePrompt(string $theme): string
{
    return <<<PROMPT
Buatkan JSON content landing page bisnis dengan struktur berikut:

- brand: string
- colors: objek { primary: hex, secondary: hex, accent: hex }
- navLinks: array objek { id: string, label: string }
- hero: objek { title: string, subtitle: string, ctaText: string, image: string }
- heroDesign: objek { variant: string, imageShape: string, imageHeight: string }
- labels: objek { packageSectionTitle: string, packageSectionSubtitle: string, featureSectionTitle: string, featureSectionSubtitle: string, gallerySectionTitle: string, gallerySectionSubtitle: string, testimonialSectionTitle: string, testimonialSectionSubtitle: string, faqSectionTitle: string, faqSectionSubtitle: string, contactSectionTitle: string, contactSectionSubtitle: string, orderSectionTitle: string, orderSectionSubtitle: string }
- contact: objek { whatsapp: string, email: string, address: string, mapsEmbedUrl: string }
- contentSectionOrder: array string berisi tepat: ["paket","features","gallery","testimonials","faq","cara-pesan"]
- features: array objek (minimal 4 item) { title: string, description: string, icon: string }
- gallery: array objek (minimal 6 item) { image: string, title: string, alt: string }
- testimonials: array objek (minimal 3 item) { name: string, quote: string }
- faq: array objek (minimal 4 item) { question: string, answer: string }
- footer: objek { company: string, address: string, phone: string, email: string, copyright: string }
- packages: array objek (minimal 3 item) { id: string, title: string, price: number, image: string, description: string }

Aturan:
- Bahasa Indonesia.
- Data harus realistis untuk landing page bisnis dengan tema: "{$theme}".
- id harus slug lowercase dengan tanda minus, unik.
- Jangan kosongkan field wajib.
- Pastikan warna kontras dan mudah dibaca.
- Untuk elemen tombol dan area berwarna solid, asumsikan teks putih.
- Pilih warna yang tetap aman dibaca dengan teks putih.
- Jangan gunakan placeholder seperti "lorem ipsum".
- JSON harus bisa langsung dipakai oleh web.
- contentSectionOrder wajib lengkap dan tanpa duplikat.
- features.icon gunakan nama icon Lucide yang umum/valid.
- Balas JSON saja tanpa markdown.
PROMPT;
}

$ch = curl_init('https://api.openai.com/v1/responses');
curl_setopt_array($ch, [
    CURLOPT_POST => true,
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_HTTPHEADER => [
        'Content-Type: application/json',
        'Authorization: Bearer ' . $apiKey
    ],
    CURLOPT_POSTFIELDS => json_encode($requestBody, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES),
    CURLOPT_TIMEOUT => 120
]);

$response = curl_exec($ch);
$curlError = curl_error($ch);
$statusCode = (int) curl_getinfo($ch, CURLINFO_HTTP_CODE);
curl_close($ch);

if ($response === false) {
    http_response_code(502);
    echo json_encode(['error' => 'Gagal menghubungi OpenAI: ' . $curlError]);
    exit;
}

http_response_code($statusCode > 0 ? $statusCode : 502);
echo $response;
