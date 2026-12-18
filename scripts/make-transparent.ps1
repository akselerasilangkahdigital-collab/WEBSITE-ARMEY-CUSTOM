Add-Type -AssemblyName System.Drawing

$srcPath = "C:\Users\INTEL INSIDE\.gemini\antigravity\brain\7b735506-14c9-46bb-9c6f-ac6feba1c0fa\.user_uploaded\media_1791865451410_55fe5da8.png"
$destPath = "C:\Users\INTEL INSIDE\.gemini\antigravity\scratch\armey-website\images\armey-logo-white.png"

$bmp = [System.Drawing.Bitmap]::FromFile($srcPath)
$newBmp = New-Object System.Drawing.Bitmap($bmp.Width, $bmp.Height, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)

for ($x = 0; $x -lt $bmp.Width; $x++) {
    for ($y = 0; $y -lt $bmp.Height; $y++) {
        $pixel = $bmp.GetPixel($x, $y)
        # Hitung brightness
        $brightness = ($pixel.R * 0.299 + $pixel.G * 0.587 + $pixel.B * 0.114)
        if ($brightness -lt 50) {
            # Hitam / background -> transparan penuh
            $newBmp.SetPixel($x, $y, [System.Drawing.Color]::FromArgb(0, 0, 0, 0))
        } else {
            # Putih -> putih bersih dengan alpha sesuai brightness
            $alpha = [int][Math]::Min(255, [Math]::Max(0, ($brightness - 40) * (255 / (255 - 40))))
            $newBmp.SetPixel($x, $y, [System.Drawing.Color]::FromArgb($alpha, 255, 255, 255))
        }
    }
}

$bmp.Dispose()
$newBmp.Save($destPath, [System.Drawing.Imaging.ImageFormat]::Png)
$newBmp.Dispose()

Write-Host "Success! Created transparent logo at $destPath"
