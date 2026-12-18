Add-Type -AssemblyName System.Drawing

$srcPath = "C:\Users\INTEL INSIDE\.gemini\antigravity\brain\7b735506-14c9-46bb-9c6f-ac6feba1c0fa\.user_uploaded\media_1791943825330_4a55a894.jpg"
$img = [System.Drawing.Bitmap]::FromFile($srcPath)
Write-Output "Image width: $($img.Width), height: $($img.Height)"

# Inspect vertical lines (separators between columns)
# The image has 5 columns. Let's find white/dark lines or column positions.
# Total width is 1024, but let's check left margin.
# In the original image:
# Left margin appears around x=96. Right margin around x=970.
# Row 1 top appears around y=30, Row 1 bottom around y=280.
# Row 2 top appears around y=290, Row 2 bottom around y=540.

$img.Dispose()
