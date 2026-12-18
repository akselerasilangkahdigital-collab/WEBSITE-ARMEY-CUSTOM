Add-Type -AssemblyName System.Drawing

$srcPath = "C:\Users\INTEL INSIDE\.gemini\antigravity\brain\7b735506-14c9-46bb-9c6f-ac6feba1c0fa\.user_uploaded\media_1791943825330_4a55a894.jpg"
$img = [System.Drawing.Bitmap]::FromFile($srcPath)

$targetDir = "images\portfolio"
if (-not (Test-Path $targetDir)) {
    New-Item -ItemType Directory -Path $targetDir -Force | Out-Null
}

$items = @(
    @{ Name = "hd-reel-jersey-lifesport.jpg"; OldName = "reel-jersey-lifesport.jpg"; Col = 0; Row = 0 },
    @{ Name = "hd-reel-pdh-ulbi.jpg"; OldName = "reel-pdh-ulbi.jpg"; Col = 1; Row = 0 },
    @{ Name = "hd-reel-rompi-almunacrew.jpg"; OldName = "reel-rompi-almunacrew.jpg"; Col = 2; Row = 0 },
    @{ Name = "hd-reel-jaket-korduroi.jpg"; OldName = "reel-jaket-korduroi-telu.jpg"; Col = 3; Row = 0 },
    @{ Name = "hd-reel-jaket-varsity.jpg"; OldName = "reel-jaket-varsity.jpg"; Col = 4; Row = 0 },
    @{ Name = "hd-reel-rompi-lanyard.jpg"; OldName = "reel-rompi-lanyard.jpg"; Col = 0; Row = 1 },
    @{ Name = "hd-reel-rompi-festival.jpg"; OldName = "reel-rompi-festival.jpg"; Col = 1; Row = 1 },
    @{ Name = "hd-reel-kaos-queforia.jpg"; OldName = "reel-kaos-queforia.jpg"; Col = 2; Row = 1 },
    @{ Name = "hd-reel-rompi-ptsbb.jpg"; OldName = "reel-rompi-ptsbb.jpg"; Col = 3; Row = 1 },
    @{ Name = "hd-reel-pdh-batik.jpg"; OldName = "reel-pdh-batik.jpg"; Col = 4; Row = 1 }
)

$colWidths = @(175, 174, 173, 174, 174)
$colStarts = @(98, 274, 449, 623, 798)

$outW = 720
$outH = 960

foreach ($item in $items) {
    $x = $colStarts[$item.Col]
    $w = $colWidths[$item.Col]
    
    if ($item.Row -eq 0) {
        $y = 30
        $h = 263
    } else {
        $y = 297
        $h = 276
    }

    $cropRect = New-Object System.Drawing.Rectangle($x, $y, $w, $h)

    # Upscale with HighQualityBicubic
    $bmpUpscaled = New-Object System.Drawing.Bitmap($outW, $outH)
    $g = [System.Drawing.Graphics]::FromImage($bmpUpscaled)
    $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
    $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
    $g.CompositingQuality = [System.Drawing.Drawing2D.CompositingQuality]::HighQuality

    $destRect = New-Object System.Drawing.Rectangle(0, 0, $outW, $outH)
    $g.DrawImage($img, $destRect, $cropRect, [System.Drawing.GraphicsUnit]::Pixel)
    $g.Dispose()

    # Unsharp Mask Sharpening
    $sharpened = New-Object System.Drawing.Bitmap($outW, $outH, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
    $rect = New-Object System.Drawing.Rectangle(0, 0, $outW, $outH)
    $srcData = $bmpUpscaled.LockBits($rect, [System.Drawing.Imaging.ImageLockMode]::ReadOnly, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
    $dstData = $sharpened.LockBits($rect, [System.Drawing.Imaging.ImageLockMode]::WriteOnly, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)

    $stride = $srcData.Stride
    $bytes = [Math]::Abs($stride) * $outH
    $srcRgb = New-Object byte[] $bytes
    $dstRgb = New-Object byte[] $bytes

    [System.Runtime.InteropServices.Marshal]::Copy($srcData.Scan0, $srcRgb, 0, $bytes)
    [Array]::Copy($srcRgb, $dstRgb, $bytes)

    $factor = 0.48

    for ($py = 1; $py -lt ($outH - 1); $py++) {
        $rowOffset = $py * $stride
        $prevRow = ($py - 1) * $stride
        $nextRow = ($py + 1) * $stride

        for ($px = 1; $px -lt ($outW - 1); $px++) {
            $colOffset = $px * 4
            for ($c = 0; $c -lt 3; $c++) {
                $idx = $rowOffset + $colOffset + $c
                $center = [int]$srcRgb[$idx]
                $up    = [int]$srcRgb[$prevRow + $colOffset + $c]
                $down  = [int]$srcRgb[$nextRow + $colOffset + $c]
                $left  = [int]$srcRgb[$rowOffset + ($px - 1) * 4 + $c]
                $right = [int]$srcRgb[$rowOffset + ($px + 1) * 4 + $c]

                $edge = (4 * $center) - ($up + $down + $left + $right)
                $val = [int]($center + ($factor * $edge))
                if ($val -lt 0) { $val = 0 }
                if ($val -gt 255) { $val = 255 }
                $dstRgb[$idx] = [byte]$val
            }
            $dstRgb[$rowOffset + $colOffset + 3] = 255
        }
    }

    [System.Runtime.InteropServices.Marshal]::Copy($dstRgb, 0, $dstData.Scan0, $bytes)
    $bmpUpscaled.UnlockBits($srcData)
    $sharpened.UnlockBits($dstData)
    $bmpUpscaled.Dispose()

    # Save as high-quality JPEG
    $encoder = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq "image/jpeg" }
    $encoderParams = New-Object System.Drawing.Imaging.EncoderParameters(1)
    $encoderParams.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter([System.Drawing.Imaging.Encoder]::Quality, [long]98)

    $destPath = Join-Path $targetDir $item.Name
    $sharpened.Save($destPath, $encoder, $encoderParams)

    $oldDestPath = Join-Path $targetDir $item.OldName
    $sharpened.Save($oldDestPath, $encoder, $encoderParams)

    $sharpened.Dispose()
    Write-Output "Generated HD Crisp Reel Cover: $destPath"
}

$img.Dispose()
Write-Output "ALL 10 PERFECT HD REEL COVERS GENERATED!"
