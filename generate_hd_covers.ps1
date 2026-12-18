Add-Type -AssemblyName System.Drawing

$targetDir = "images\portfolio"
if (-not (Test-Path $targetDir)) {
    New-Item -ItemType Directory -Path $targetDir -Force | Out-Null
}

function Create-HDCover {
    param (
        [string]$Filename,
        [string]$TitleMain,
        [string]$TitleSub,
        [string]$CategoryBadge,
        [string]$ClientBadge,
        [string]$CatalogImgPath,
        [string]$AccentColorHex,
        [string]$CropSourcePath
    )

    $width = 720
    $height = 960
    $bmp = New-Object System.Drawing.Bitmap($width, $height)
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    
    $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
    $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
    $g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit

    # 1. Background
    # If crop source exists, upscale it as realistic backdrop with soft blur/darkening
    $accentColor = [System.Drawing.ColorTranslator]::FromHtml($AccentColorHex)
    $darkBg = [System.Drawing.Color]::FromArgb(255, 12, 14, 24)
    $brush = New-Object System.Drawing.Drawing2D.LinearGradientBrush(
        (New-Object System.Drawing.Point(0, 0)),
        (New-Object System.Drawing.Point(0, $height)),
        $darkBg,
        [System.Drawing.Color]::FromArgb(255, 18, 12, 32)
    )
    $g.FillRectangle($brush, 0, 0, $width, $height)
    $brush.Dispose()

    # Backdrop texture from reel crop
    if ($CropSourcePath -and (Test-Path $CropSourcePath)) {
        $cropBmp = [System.Drawing.Bitmap]::FromFile($CropSourcePath)
        $g.DrawImage($cropBmp, 0, 0, $width, $height)
        $cropBmp.Dispose()

        # Dark overlay with gradient for razor-sharp text readability
        $overlayBrush = New-Object System.Drawing.Drawing2D.LinearGradientBrush(
            (New-Object System.Drawing.Point(0, 0)),
            (New-Object System.Drawing.Point(0, $height)),
            [System.Drawing.Color]::FromArgb(120, 10, 10, 20),
            [System.Drawing.Color]::FromArgb(235, 8, 8, 16)
        )
        $g.FillRectangle($overlayBrush, 0, 0, $width, $height)
        $overlayBrush.Dispose()
    }

    # 2. Crisp Catalog Product Layer (Center) if available
    if ($CatalogImgPath -and (Test-Path $CatalogImgPath)) {
        $catBmp = [System.Drawing.Bitmap]::FromFile($CatalogImgPath)
        $pWidth = 460
        $pHeight = 460
        $px = [int](($width - $pWidth) / 2)
        $py = [int](($height - $pHeight) / 2) - 40
        $g.DrawImage($catBmp, $px, $py, $pWidth, $pHeight)
        $catBmp.Dispose()
    }

    # 3. Ambient Lighting Glow
    $glowPen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(90, $accentColor), 6)
    $g.DrawRoundedRectangle = {
        param($graphics, $pen, $rect, $radius)
        # fallback simple rect if needed
    }

    # 4. Top Header (@armey_custom • Reels Resmi)
    $headerFont = New-Object System.Drawing.Font("Arial", 16, [System.Drawing.FontStyle]::Bold)
    $headerSubFont = New-Object System.Drawing.Font("Arial", 12, [System.Drawing.FontStyle]::Regular)
    $whiteBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::White)
    $purpleBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 192, 132, 252))
    $goldBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 251, 191, 36))

    # Top avatar circle
    $avatarBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 147, 51, 234))
    $g.FillEllipse($avatarBrush, 36, 36, 48, 48)
    $avatarBrush.Dispose()
    
    $logoFont = New-Object System.Drawing.Font("Arial", 18, [System.Drawing.FontStyle]::Bold)
    $g.DrawString("A", $logoFont, $whiteBrush, 48, 44)
    $logoFont.Dispose()

    $g.DrawString("@armey_custom", $headerFont, $whiteBrush, 96, 38)
    $g.DrawString("Karya Produksi Asli Resmi", $headerSubFont, $purpleBrush, 96, 62)

    # 5. Prominent 3D Typography at Bottom
    $fontMain = New-Object System.Drawing.Font("Impact", 42, [System.Drawing.FontStyle]::Bold)
    $fontSub = New-Object System.Drawing.Font("Impact", 36, [System.Drawing.FontStyle]::Bold)
    $blackBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(240, 0, 0, 0))
    $accentBrush = New-Object System.Drawing.SolidBrush($accentColor)

    # String measure
    $mainSize = $g.MeasureString($TitleMain, $fontMain)
    $subSize = $g.MeasureString($TitleSub, $fontSub)
    
    $mainX = [int](($width - $mainSize.Width) / 2)
    $mainY = $height - 240
    $subX = [int](($width - $subSize.Width) / 2)
    $subY = $mainY + 68

    # Shadow / Outline for 3D effect
    for ($dx = -3; $dx -le 3; $dx++) {
        for ($dy = -3; $dy -le 3; $dy++) {
            $g.DrawString($TitleMain, $fontMain, $blackBrush, $mainX + $dx, $mainY + $dy)
            $g.DrawString($TitleSub, $fontSub, $blackBrush, $subX + $dx, $subY + $dy)
        }
    }

    # Main text fill
    $g.DrawString($TitleMain, $fontMain, $whiteBrush, $mainX, $mainY)
    $g.DrawString($TitleSub, $fontSub, $accentBrush, $subX, $subY)

    # Bottom badge: Category & Client
    $pillFont = New-Object System.Drawing.Font("Arial", 13, [System.Drawing.FontStyle]::Bold)
    $pillText = "$CategoryBadge | $ClientBadge"
    $pillSize = $g.MeasureString($pillText, $pillFont)
    $pillX = [int](($width - $pillSize.Width) / 2)
    $pillY = $subY + 70

    $pillBgBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(180, 0, 0, 0))
    $g.FillRectangle($pillBgBrush, $pillX - 16, $pillY - 6, [int]($pillSize.Width + 32), [int]($pillSize.Height + 12))
    $pillBgBrush.Dispose()

    $g.DrawString($pillText, $pillFont, $goldBrush, $pillX, $pillY)

    # Clean up fonts
    $fontMain.Dispose()
    $fontSub.Dispose()
    $headerFont.Dispose()
    $headerSubFont.Dispose()
    $pillFont.Dispose()
    $whiteBrush.Dispose()
    $blackBrush.Dispose()
    $purpleBrush.Dispose()
    $goldBrush.Dispose()
    $accentBrush.Dispose()
    $g.Dispose()

    $destPath = Join-Path $targetDir $Filename
    $bmp.Save($destPath, [System.Drawing.Imaging.ImageFormat]::Jpeg)
    $bmp.Dispose()
    Write-Output "Generated HD Cover: $destPath"
}

# Generate HD crisp covers for all 10 products
Create-HDCover -Filename "hd-reel-jersey-lifesport.jpg" -TitleMain "JERSEY CUSTOM" -TitleSub "LIFE SPORT GYM" -CategoryBadge "JERSEY PRINTING" -ClientBadge "LIFE SPORT GYM" -CatalogImgPath "images\catalog\stelan-olahraga-sma.png" -AccentColorHex "#38BDF8" -CropSourcePath "images\portfolio\reel-jersey-lifesport.jpg"

Create-HDCover -Filename "hd-reel-pdh-ulbi.jpg" -TitleMain "PDH CUSTOM" -TitleSub "MPM ULBI BANDUNG" -CategoryBadge "PDH & KEMEJA" -ClientBadge "MPM ULBI" -CatalogImgPath "images\catalog\kemeja-pdh-pdl.png" -AccentColorHex "#A855F7" -CropSourcePath "images\portfolio\reel-pdh-ulbi.jpg"

Create-HDCover -Filename "hd-reel-rompi-almunacrew.jpg" -TitleMain "ROMPI WATERPROOF" -TitleSub "ALMUNA CREW" -CategoryBadge "ROMPI TACTICAL" -ClientBadge "ALMUNA CREW" -CatalogImgPath "images\catalog\rompi.png" -AccentColorHex "#4ADE80" -CropSourcePath "images\portfolio\reel-rompi-almunacrew.jpg"

Create-HDCover -Filename "hd-reel-jaket-korduroi.jpg" -TitleMain "JAKET KORDUROI" -TitleSub "PHYSTON TEL-U" -CategoryBadge "JAKET VINTAGE" -ClientBadge "TELKOM UNIVERSITY" -CatalogImgPath "images\catalog\jaket.png" -AccentColorHex "#FBBF24" -CropSourcePath "images\portfolio\reel-jaket-korduroi-telu.jpg"

Create-HDCover -Filename "hd-reel-jaket-varsity.jpg" -TitleMain "JAKET VARSITY" -TitleSub "PUSAT PERHATIAN" -CategoryBadge "VARSITY CAMPUS" -ClientBadge "TELKOM UNIVERSITY" -CatalogImgPath "images\catalog\hoodie.png" -AccentColorHex "#60A5FA" -CropSourcePath "images\portfolio\reel-jaket-varsity.jpg"

Create-HDCover -Filename "hd-reel-rompi-lanyard.jpg" -TitleMain "ROMPI LAPANGAN" -TitleSub "MULTI-POCKET LANYARD" -CategoryBadge "ROMPI WATERPROOF" -ClientBadge "PT BAJA MULTI" -CatalogImgPath "images\catalog\knv-012.png" -AccentColorHex "#38BDF8" -CropSourcePath "images\portfolio\reel-rompi-lanyard.jpg"

Create-HDCover -Filename "hd-reel-rompi-festival.jpg" -TitleMain "ROMPI KRU EVENT" -TitleSub "FESTIVAL OUTDOOR" -CategoryBadge "KRU LAPANGAN" -ClientBadge "MUSIC FESTIVAL" -CatalogImgPath "images\catalog\knv-021.png" -AccentColorHex "#F43F5E" -CropSourcePath "images\portfolio\reel-rompi-festival.jpg"

Create-HDCover -Filename "hd-reel-kaos-queforia.jpg" -TitleMain "KAOS CUSTOM" -TitleSub "MPK QUEFORIA" -CategoryBadge "COTTON COMBED" -ClientBadge "MPK QUEFORIA" -CatalogImgPath "images\catalog\kaos-oblong.png" -AccentColorHex "#38BDF8" -CropSourcePath "images\portfolio\reel-kaos-queforia.jpg"

Create-HDCover -Filename "hd-reel-rompi-ptsbb.jpg" -TitleMain "ROMPI REFLEKTIF" -TitleSub "SAFETY PT SBB" -CategoryBadge "SAFETY HSE K3" -ClientBadge "PT SBB MANDIRI" -CatalogImgPath "images\catalog\knv-004.jpg" -AccentColorHex "#FBBF24" -CropSourcePath "images\portfolio\reel-rompi-ptsbb.jpg"

Create-HDCover -Filename "hd-reel-pdh-batik.jpg" -TitleMain "KEMEJA PDH" -TitleSub "BATIK NUSANTARA" -CategoryBadge "PDH JURUSAN" -ClientBadge "INSTANSI RESMI" -CatalogImgPath "images\catalog\knv-001.png" -AccentColorHex "#EC4899" -CropSourcePath "images\portfolio\reel-pdh-batik.jpg"
