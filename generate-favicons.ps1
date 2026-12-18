Add-Type -AssemblyName System.Drawing
$srcPath = 'C:/Users/INTEL INSIDE/.gemini/antigravity/brain/7b735506-14c9-46bb-9c6f-ac6feba1c0fa/.user_uploaded/media_1792306226659_3523e811.jpg'
$srcBmp = New-Object System.Drawing.Bitmap($srcPath)

# 1. Simpan versi original full resolution (1024x1024)
$srcBmp.Save('C:/Users/INTEL INSIDE/.gemini/antigravity/scratch/armey-website/images/armey-logo-icon.jpg', [System.Drawing.Imaging.ImageFormat]::Jpeg)

# 2. Buat favicon transparan dengan crop pas di rounded squircle
# Squircle terletak di x=145, y=145, w=734, h=734
$cropRect = New-Object System.Drawing.Rectangle(145, 145, 734, 734)
$cropped = New-Object System.Drawing.Bitmap(734, 734, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
$gCrop = [System.Drawing.Graphics]::FromImage($cropped)
$gCrop.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
$gCrop.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
$gCrop.DrawImage($srcBmp, 0, 0, $cropRect, [System.Drawing.GraphicsUnit]::Pixel)
$gCrop.Dispose()

function CreateRoundedIcon($source, $size, $radius) {
    $dest = New-Object System.Drawing.Bitmap($size, $size, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
    $g = [System.Drawing.Graphics]::FromImage($dest)
    $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
    $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
    $g.Clear([System.Drawing.Color]::Transparent)

    $path = New-Object System.Drawing.Drawing2D.GraphicsPath
    $d = $radius * 2
    $path.AddArc(0, 0, $d, $d, 180, 90)
    $path.AddArc($size - $d, 0, $d, $d, 270, 90)
    $path.AddArc($size - $d, $size - $d, $d, $d, 0, 90)
    $path.AddArc(0, $size - $d, $d, $d, 90, 90)
    $path.CloseFigure()

    $g.SetClip($path)
    $g.DrawImage($source, 0, 0, $size, $size)
    $g.ResetClip()
    $g.Dispose()
    return $dest
}

# Buat icon 512, 192, 64, 32
$icon512 = CreateRoundedIcon $cropped 512 110
$icon192 = CreateRoundedIcon $cropped 192 42
$icon64  = CreateRoundedIcon $cropped 64 14
$icon32  = CreateRoundedIcon $cropped 32 7

$icon512.Save('C:/Users/INTEL INSIDE/.gemini/antigravity/scratch/armey-website/images/armey-favicon-512.png', [System.Drawing.Imaging.ImageFormat]::Png)
$icon192.Save('C:/Users/INTEL INSIDE/.gemini/antigravity/scratch/armey-website/images/armey-favicon-192.png', [System.Drawing.Imaging.ImageFormat]::Png)
$icon64.Save('C:/Users/INTEL INSIDE/.gemini/antigravity/scratch/armey-website/images/armey-favicon-64.png', [System.Drawing.Imaging.ImageFormat]::Png)
$icon32.Save('C:/Users/INTEL INSIDE/.gemini/antigravity/scratch/armey-website/images/armey-favicon-32.png', [System.Drawing.Imaging.ImageFormat]::Png)
$icon32.Save('C:/Users/INTEL INSIDE/.gemini/antigravity/scratch/armey-website/favicon.png', [System.Drawing.Imaging.ImageFormat]::Png)
$icon32.Save('C:/Users/INTEL INSIDE/.gemini/antigravity/scratch/armey-website/favicon.ico', [System.Drawing.Imaging.ImageFormat]::Png)

Write-Output 'Favicon generation complete!'
