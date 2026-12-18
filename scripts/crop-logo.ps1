Add-Type -AssemblyName System.Drawing

$srcPath = "C:\Users\INTEL INSIDE\.gemini\antigravity\scratch\armey-website\images\armey-logo-white.png"
$bmp = [System.Drawing.Bitmap]::FromFile($srcPath)

$minX = $bmp.Width
$maxX = 0
$minY = $bmp.Height
$maxY = 0

for ($x = 0; $x -lt $bmp.Width; $x++) {
    for ($y = 0; $y -lt $bmp.Height; $y++) {
        $p = $bmp.GetPixel($x, $y)
        if ($p.A -gt 20) {
            if ($x -lt $minX) { $minX = $x }
            if ($x -gt $maxX) { $maxX = $x }
            if ($y -lt $minY) { $minY = $y }
            if ($y -gt $maxY) { $maxY = $y }
        }
    }
}

Write-Host "Bounds: X: $minX to $maxX, Y: $minY to $maxY"

$cropW = $maxX - $minX + 1
$cropH = $maxY - $minY + 1

$cropBmp = New-Object System.Drawing.Bitmap($cropW, $cropH, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
$g = [System.Drawing.Graphics]::FromImage($cropBmp)
$srcRect = New-Object System.Drawing.Rectangle($minX, $minY, $cropW, $cropH)
$destRect = New-Object System.Drawing.Rectangle(0, 0, $cropW, $cropH)

$g.DrawImage($bmp, $destRect, $srcRect, [System.Drawing.GraphicsUnit]::Pixel)
$g.Dispose()
$bmp.Dispose()

# Simpan hasil crop
$cropBmp.Save("C:\Users\INTEL INSIDE\.gemini\antigravity\scratch\armey-website\images\armey-logo-cropped.png", [System.Drawing.Imaging.ImageFormat]::Png)
$cropBmp.Dispose()

# Overwrite ke armey-logo-white.png
Copy-Item -Force "C:\Users\INTEL INSIDE\.gemini\antigravity\scratch\armey-website\images\armey-logo-cropped.png" "C:\Users\INTEL INSIDE\.gemini\antigravity\scratch\armey-website\images\armey-logo-white.png"
Remove-Item -Force "C:\Users\INTEL INSIDE\.gemini\antigravity\scratch\armey-website\images\armey-logo-cropped.png"

Write-Host "Success cropped logo! New size: $cropW x $cropH"
