Add-Type -AssemblyName System.Drawing

$srcPath = "C:\Users\INTEL INSIDE\.gemini\antigravity\brain\7b735506-14c9-46bb-9c6f-ac6feba1c0fa\.user_uploaded\media_1791943825330_4a55a894.jpg"
$img = [System.Drawing.Bitmap]::FromFile($srcPath)

Write-Output "Checking y row separator..."
for ($y = 250; $y -le 280; $y += 2) {
    $c = $img.GetPixel(300, $y)
    Write-Output "y=$y : R$($c.R) G$($c.G) B$($c.B)"
}

Write-Output "Checking bottom y..."
for ($y = 510; $y -le 570; $y += 5) {
    $c = $img.GetPixel(300, $y)
    Write-Output "y=$y : R$($c.R) G$($c.G) B$($c.B)"
}

$img.Dispose()
