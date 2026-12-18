Add-Type -AssemblyName System.Drawing

$srcPath = "C:\Users\INTEL INSIDE\.gemini\antigravity\brain\7b735506-14c9-46bb-9c6f-ac6feba1c0fa\.user_uploaded\media_1791943825330_4a55a894.jpg"
$img = [System.Drawing.Bitmap]::FromFile($srcPath)

$targetDir = "images\portfolio"

$items = @(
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
    
    # Precise Row 1 crop starting at y=280 to eliminate any top row bleed
    $y = 280
    $h = 246

    $cropRect = New-Object System.Drawing.Rectangle($x, $y, $w, $h)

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
    Write-Output "Perfected Row 1 Cover: $destPath & $oldDestPath"
}

$img.Dispose()

# Also sync row 0 HD files to reel-*.jpg
Copy-Item "images\portfolio\hd-reel-jersey-lifesport.jpg" "images\portfolio\reel-jersey-lifesport.jpg" -Force
Copy-Item "images\portfolio\hd-reel-pdh-ulbi.jpg" "images\portfolio\reel-pdh-ulbi.jpg" -Force
Copy-Item "images\portfolio\hd-reel-rompi-almunacrew.jpg" "images\portfolio\reel-rompi-almunacrew.jpg" -Force
Copy-Item "images\portfolio\hd-reel-jaket-korduroi.jpg" "images\portfolio\reel-jaket-korduroi-telu.jpg" -Force
Copy-Item "images\portfolio\hd-reel-jaket-varsity.jpg" "images\portfolio\reel-jaket-varsity.jpg" -Force

Write-Output "ROW 1 PERFECTED AND ROW 0 SYNCED!"
