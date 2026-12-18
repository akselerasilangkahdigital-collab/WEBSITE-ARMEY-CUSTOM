Add-Type -AssemblyName System.Drawing

function UpscaleAndSharpen {
    param (
        [string]$SrcCropPath,
        [string]$DstPath,
        [int]$TargetWidth = 700,
        [int]$TargetHeight = 1120
    )

    $src = [System.Drawing.Bitmap]::FromFile($SrcCropPath)
    
    # Trim 2px off top to remove any white border artifact
    $trimTop = 2
    $cropRect = New-Object System.Drawing.Rectangle(0, $trimTop, $src.Width, ($src.Height - $trimTop))

    # 1. High Quality Bicubic Upscale
    $upscaled = New-Object System.Drawing.Bitmap($TargetWidth, $TargetHeight)
    $g = [System.Drawing.Graphics]::FromImage($upscaled)
    $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
    $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
    $g.CompositingQuality = [System.Drawing.Drawing2D.CompositingQuality]::HighQuality

    $destRect = New-Object System.Drawing.Rectangle(0, 0, $TargetWidth, $TargetHeight)
    $g.DrawImage($src, $destRect, $cropRect, [System.Drawing.GraphicsUnit]::Pixel)
    $g.Dispose()
    $src.Dispose()

    # 2. Apply Sharpening Convolution Filter (3x3 Laplacian / Unsharp Mask kernel)
    # Kernel:
    # [ -0.25, -0.5, -0.25 ]
    # [ -0.5,   4.0, -0.5  ]
    # [ -0.25, -0.5, -0.25 ]
    # Blended with original for crisp edges without noise
    $sharpened = New-Object System.Drawing.Bitmap($TargetWidth, $TargetHeight, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
    
    $rect = New-Object System.Drawing.Rectangle(0, 0, $TargetWidth, $TargetHeight)
    $srcData = $upscaled.LockBits($rect, [System.Drawing.Imaging.ImageLockMode]::ReadOnly, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
    $dstData = $sharpened.LockBits($rect, [System.Drawing.Imaging.ImageLockMode]::WriteOnly, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)

    $stride = $srcData.Stride
    $bytes = [Math]::Abs($stride) * $TargetHeight
    $srcRgb = New-Object byte[] $bytes
    $dstRgb = New-Object byte[] $bytes

    [System.Runtime.InteropServices.Marshal]::Copy($srcData.Scan0, $srcRgb, 0, $bytes)

    # Copy border pixels directly
    [Array]::Copy($srcRgb, $dstRgb, $bytes)

    # Sharpening strength factor (0.45 gives great punch to text & edges without haloing)
    $factor = 0.45

    for ($y = 1; $y -lt ($TargetHeight - 1); $y++) {
        $rowOffset = $y * $stride
        $prevRow = ($y - 1) * $stride
        $nextRow = ($y + 1) * $stride

        for ($x = 1; $x -lt ($TargetWidth - 1); $x++) {
            $colOffset = $x * 4

            # B, G, R channels
            for ($c = 0; $c -lt 3; $c++) {
                $idx = $rowOffset + $colOffset + $c
                $center = [int]$srcRgb[$idx]
                
                # Cross neighbors
                $up    = [int]$srcRgb[$prevRow + $colOffset + $c]
                $down  = [int]$srcRgb[$nextRow + $colOffset + $c]
                $left  = [int]$srcRgb[$rowOffset + ($x - 1) * 4 + $c]
                $right = [int]$srcRgb[$rowOffset + ($x + 1) * 4 + $c]

                # High-pass edge: 4 * center - sum of neighbors
                $edge = (4 * $center) - ($up + $down + $left + $right)
                
                $val = [int]($center + ($factor * $edge))
                if ($val -lt 0) { $val = 0 }
                if ($val -gt 255) { $val = 255 }

                $dstRgb[$idx] = [byte]$val
            }
            # Alpha remains 255
            $dstRgb[$rowOffset + $colOffset + 3] = 255
        }
    }

    [System.Runtime.InteropServices.Marshal]::Copy($dstRgb, 0, $dstData.Scan0, $bytes)
    $upscaled.UnlockBits($srcData)
    $sharpened.UnlockBits($dstData)
    $upscaled.Dispose()

    # Save with high-quality JPEG encoder (quality=98)
    $encoder = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq "image/jpeg" }
    $encoderParams = New-Object System.Drawing.Imaging.EncoderParameters(1)
    $encoderParams.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter([System.Drawing.Imaging.Encoder]::Quality, [long]98)

    $sharpened.Save($DstPath, $encoder, $encoderParams)
    $sharpened.Dispose()
    Write-Output "Successfully upscaled & sharpened to: $DstPath"
}

UpscaleAndSharpen -SrcCropPath "images\portfolio\reel-jersey-lifesport.jpg" -DstPath "images\portfolio\test-sharp-jersey.jpg"
