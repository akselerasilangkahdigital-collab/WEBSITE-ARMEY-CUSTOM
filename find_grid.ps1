Add-Type -AssemblyName System.Drawing

$srcPath = "C:\Users\INTEL INSIDE\.gemini\antigravity\brain\7b735506-14c9-46bb-9c6f-ac6feba1c0fa\.user_uploaded\media_1791943825330_4a55a894.jpg"
$img = [System.Drawing.Bitmap]::FromFile($srcPath)

# Sample horizontal slice along row 1 (say y = 150)
$slice = ""
for ($x = 0; $x -lt $img.Width; $x += 10) {
    $c = $img.GetPixel($x, 150)
    # Check if dark or light
    $slice += "$x : R$($c.R) G$($c.G) B$($c.B) | "
}
Write-Output "Y=150 profile:"
# Let's find white margin on left and right
for ($x = 0; $x -lt 200; $x += 5) {
    $c = $img.GetPixel($x, 150)
    if ($c.R -gt 240 -and $c.G -gt 240 -and $c.B -gt 240) {
        # White background outside the Instagram grid
    } else {
        Write-Output "First non-white pixel at x=$x (R$($c.R) G$($c.G) B$($c.B))"
        break
    }
}

for ($x = $img.Width - 1; $x -gt 800; $x -= 5) {
    $c = $img.GetPixel($x, 150)
    if ($c.R -gt 240 -and $c.G -gt 240 -and $c.B -gt 240) {
        # White background
    } else {
        Write-Output "Last non-white pixel at x=$x (R$($c.R) G$($c.G) B$($c.B))"
        break
    }
}

# Let's check Y boundaries
for ($y = 0; $y -lt 100; $y += 5) {
    $c = $img.GetPixel(300, $y)
    if ($c.R -gt 240 -and $c.G -gt 240 -and $c.B -gt 240) {
        # White
    } else {
        Write-Output "First non-white pixel at y=$y"
        break
    }
}

$img.Dispose()
