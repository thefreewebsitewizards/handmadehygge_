# Simple PowerShell HTTP Server
$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add('http://localhost:8082/')
$listener.Start()

Write-Host 'Server started at http://localhost:8082/'
Write-Host 'Press Ctrl+C to stop'

try {
    while ($listener.IsListening) {
        $context = $listener.GetContext()
        $request = $context.Request
        $response = $context.Response
        
        $url = $request.Url.LocalPath
        if ($url -eq '/') { $url = '/index.html' }
        
        $filePath = Join-Path $PWD $url.TrimStart('/')
        
        if (Test-Path $filePath -PathType Leaf) {
            $content = Get-Content $filePath -Raw -Encoding UTF8
            $response.ContentType = switch ([System.IO.Path]::GetExtension($filePath)) {
                '.html' { 'text/html; charset=utf-8' }
                '.css' { 'text/css; charset=utf-8' }
                '.js' { 'application/javascript; charset=utf-8' }
                '.jpg' { 'image/jpeg' }
                '.png' { 'image/png' }
                default { 'text/plain; charset=utf-8' }
            }
            $buffer = [System.Text.Encoding]::UTF8.GetBytes($content)
            $response.ContentLength64 = $buffer.Length
            $response.OutputStream.Write($buffer, 0, $buffer.Length)
        } else {
            $response.StatusCode = 404
            $response.StatusDescription = 'Not Found'
        }
        
        $response.Close()
    }
} finally {
    $listener.Stop()
}