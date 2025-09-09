"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Copy, Palette, RefreshCw } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface ColorValues {
  hex: string
  rgb: { r: number; g: number; b: number }
  rgba: { r: number; g: number; b: number; a: number }
}

export default function ColorConverter() {
  const [hexInput, setHexInput] = useState("#6366f1")
  const [colorValues, setColorValues] = useState<ColorValues>({
    hex: "#6366f1",
    rgb: { r: 99, g: 102, b: 241 },
    rgba: { r: 99, g: 102, b: 241, a: 1 },
  })
  const [isValidHex, setIsValidHex] = useState(true)
  const { toast } = useToast()

  const hexToRgb = (hex: string): { r: number; g: number; b: number } | null => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
    return result
      ? {
          r: Number.parseInt(result[1], 16),
          g: Number.parseInt(result[2], 16),
          b: Number.parseInt(result[3], 16),
        }
      : null
  }

  const rgbToHex = (r: number, g: number, b: number): string => {
    return (
      "#" +
      [r, g, b]
        .map((x) => {
          const hex = x.toString(16)
          return hex.length === 1 ? "0" + hex : hex
        })
        .join("")
    )
  }

  const validateHex = (hex: string): boolean => {
    return /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/.test(hex)
  }

  const convertColor = (hex: string) => {
    if (!validateHex(hex)) {
      setIsValidHex(false)
      return
    }

    setIsValidHex(true)
    const rgb = hexToRgb(hex)
    if (rgb) {
      setColorValues({
        hex: hex.toUpperCase(),
        rgb,
        rgba: { ...rgb, a: 1 },
      })
    }
  }

  useEffect(() => {
    convertColor(hexInput)
  }, [hexInput])

  const handleColorPickerChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newHex = e.target.value
    setHexInput(newHex)
  }

  const copyToClipboard = async (text: string, format: string) => {
    try {
      await navigator.clipboard.writeText(text)
      toast({
        title: "Copied!",
        description: `${format} value copied to clipboard`,
      })
    } catch (err) {
      toast({
        title: "Failed to copy",
        description: "Please try again",
        variant: "destructive",
      })
    }
  }

  const generateRandomColor = () => {
    const randomHex =
      "#" +
      Math.floor(Math.random() * 16777215)
        .toString(16)
        .padStart(6, "0")
    setHexInput(randomHex)
  }

  const rgbString = `rgb(${colorValues.rgb.r}, ${colorValues.rgb.g}, ${colorValues.rgb.b})`
  const rgbaString = `rgba(${colorValues.rgba.r}, ${colorValues.rgba.g}, ${colorValues.rgba.b}, ${colorValues.rgba.a})`

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Palette className="h-8 w-8 text-accent" />
            <h1 className="text-4xl font-bold text-foreground">Color Converter</h1>
          </div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Professional HEX to RGB and RGBA color converter for designers and developers
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Input Section */}
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span>Input Color</span>
                <Button variant="outline" size="sm" onClick={generateRandomColor} className="ml-auto bg-transparent">
                  <RefreshCw className="h-4 w-4 mr-1" />
                  Random
                </Button>
              </CardTitle>
              <CardDescription>
                Enter a HEX color code or use the color picker to convert to RGB and RGBA formats
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="color-picker">Visual Color Picker</Label>
                <div className="flex items-center gap-4">
                  <input
                    id="color-picker"
                    type="color"
                    value={isValidHex ? colorValues.hex : "#6366f1"}
                    onChange={handleColorPickerChange}
                    className="w-16 h-16 rounded-lg border-2 border-border cursor-pointer bg-transparent"
                    style={{
                      WebkitAppearance: "none",
                      appearance: "none",
                      backgroundColor: "transparent",
                      border: "2px solid hsl(var(--border))",
                      borderRadius: "0.5rem",
                    }}
                  />
                  <div className="flex-1">
                    <p className="text-sm text-muted-foreground">
                      Click to open the color picker and visually select any color
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="hex-input">HEX Color Code</Label>
                <Input
                  id="hex-input"
                  type="text"
                  placeholder="#6366f1"
                  value={hexInput}
                  onChange={(e) => setHexInput(e.target.value)}
                  className={`text-lg font-mono ${!isValidHex ? "border-destructive" : ""}`}
                />
                {!isValidHex && (
                  <p className="text-sm text-destructive">
                    Please enter a valid HEX color code (e.g., #6366f1 or #fff)
                  </p>
                )}
              </div>

              {/* Color Preview */}
              <div className="space-y-2">
                <Label>Color Preview</Label>
                <div className="relative">
                  <div
                    className="w-full h-32 rounded-lg border-2 border-border shadow-inner"
                    style={{ backgroundColor: isValidHex ? colorValues.hex : "#f3f4f6" }}
                  />
                  {isValidHex && (
                    <Badge variant="secondary" className="absolute bottom-2 right-2 bg-background/90 backdrop-blur-sm">
                      {colorValues.hex}
                    </Badge>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Output Section */}
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle>Converted Values</CardTitle>
              <CardDescription>RGB and RGBA values ready to use in your projects</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* RGB Output */}
              <div className="space-y-3">
                <Label>RGB Format</Label>
                <div className="flex items-center gap-2">
                  <div className="flex-1 p-3 bg-muted rounded-lg border">
                    <code className="text-sm font-mono text-card-foreground">{rgbString}</code>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => copyToClipboard(rgbString, "RGB")}
                    disabled={!isValidHex}
                  >
                    <Copy className="h-4 w-4" />
                  </Button>
                </div>
                <div className="grid grid-cols-3 gap-2 text-sm">
                  <div className="text-center p-2 bg-muted rounded">
                    <div className="font-semibold text-accent">R</div>
                    <div className="font-mono">{colorValues.rgb.r}</div>
                  </div>
                  <div className="text-center p-2 bg-muted rounded">
                    <div className="font-semibold text-accent">G</div>
                    <div className="font-mono">{colorValues.rgb.g}</div>
                  </div>
                  <div className="text-center p-2 bg-muted rounded">
                    <div className="font-semibold text-accent">B</div>
                    <div className="font-mono">{colorValues.rgb.b}</div>
                  </div>
                </div>
              </div>

              {/* RGBA Output */}
              <div className="space-y-3">
                <Label>RGBA Format</Label>
                <div className="flex items-center gap-2">
                  <div className="flex-1 p-3 bg-muted rounded-lg border">
                    <code className="text-sm font-mono text-card-foreground">{rgbaString}</code>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => copyToClipboard(rgbaString, "RGBA")}
                    disabled={!isValidHex}
                  >
                    <Copy className="h-4 w-4" />
                  </Button>
                </div>
                <div className="grid grid-cols-4 gap-2 text-sm">
                  <div className="text-center p-2 bg-muted rounded">
                    <div className="font-semibold text-accent">R</div>
                    <div className="font-mono">{colorValues.rgba.r}</div>
                  </div>
                  <div className="text-center p-2 bg-muted rounded">
                    <div className="font-semibold text-accent">G</div>
                    <div className="font-mono">{colorValues.rgba.g}</div>
                  </div>
                  <div className="text-center p-2 bg-muted rounded">
                    <div className="font-semibold text-accent">B</div>
                    <div className="font-mono">{colorValues.rgba.b}</div>
                  </div>
                  <div className="text-center p-2 bg-muted rounded">
                    <div className="font-semibold text-accent">A</div>
                    <div className="font-mono">{colorValues.rgba.a}</div>
                  </div>
                </div>
              </div>

              {/* HEX Output */}
              <div className="space-y-3">
                <Label>HEX Format</Label>
                <div className="flex items-center gap-2">
                  <div className="flex-1 p-3 bg-muted rounded-lg border">
                    <code className="text-sm font-mono text-card-foreground">{colorValues.hex}</code>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => copyToClipboard(colorValues.hex, "HEX")}
                    disabled={!isValidHex}
                  >
                    <Copy className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Footer */}
        <div className="text-center mt-12 text-muted-foreground">
          <p className="text-sm">Built for designers and developers who need quick, accurate color conversions</p>
        </div>
      </div>
    </div>
  )
}
