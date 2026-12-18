Add-Type -AssemblyName System.Drawing

$srcPath = "C:\Users\INTEL INSIDE\.gemini\antigravity\brain\7b735506-14c9-46bb-9c6f-ac6feba1c0fa\.user_uploaded\media_1791943825330_4a55a894.jpg"
$img = [System.Drawing.Bitmap]::FromFile($srcPath)

for ($y = 260; $y -le 320; $y++) {
    $c = $img.GetPixel(700, $y)
    if ($c.R -gt 200 -and $c.G -gt 200 -and $c.B -gt 200) {
        Write-Output "WHITE LINE AT Y=$y (R=$($c.R), G=$($c.G), B=$($c.B))"
    }
}

$img.Dispose()
