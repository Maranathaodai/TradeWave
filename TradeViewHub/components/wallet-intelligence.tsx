"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { 
  TrendingUp, 
  TrendingDown, 
  Shield, 
  Activity, 
  Clock, 
  Target,
  AlertTriangle,
  CheckCircle,
  BarChart3,
  PieChart,
  Zap
} from "lucide-react"
import { cn } from "@/lib/utils"
import type { WalletInsights } from "@/lib/wallet-intelligence"

interface WalletIntelligenceProps {
  insights: WalletInsights
  address: string
  className?: string
}

export function WalletIntelligence({ insights, address, className }: WalletIntelligenceProps) {
  const { riskScore, tradingStyle, performanceMetrics, behavioralPatterns, recommendations } = insights

  const getRiskColor = (score: number) => {
    if (score < 30) return "text-green-600"
    if (score < 60) return "text-yellow-600"
    return "text-red-600"
  }

  const getRiskBgColor = (score: number) => {
    if (score < 30) return "bg-green-100 dark:bg-green-900/20"
    if (score < 60) return "bg-yellow-100 dark:bg-yellow-900/20"
    return "bg-red-100 dark:bg-red-900/20"
  }

  const getTradingStyleIcon = (style: string) => {
    switch (style) {
      case 'day_trader': return <Zap className="h-4 w-4" />
      case 'swing_trader': return <TrendingUp className="h-4 w-4" />
      case 'hodler': return <Shield className="h-4 w-4" />
      case 'defi_farmer': return <PieChart className="h-4 w-4" />
      case 'nft_collector': return <Target className="h-4 w-4" />
      default: return <Activity className="h-4 w-4" />
    }
  }

  const getTradingStyleColor = (style: string) => {
    switch (style) {
      case 'day_trader': return "bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300"
      case 'swing_trader': return "bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-300"
      case 'hodler': return "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300"
      case 'defi_farmer': return "bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-300"
      case 'nft_collector': return "bg-pink-100 text-pink-800 dark:bg-pink-900/20 dark:text-pink-300"
      default: return "bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-300"
    }
  }

  const formatTradingStyle = (style: string) => {
    return style.split('_').map(word => 
      word.charAt(0).toUpperCase() + word.slice(1)
    ).join(' ')
  }

  return (
    <div className={cn("space-y-6", className)}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Wallet Intelligence</h2>
          <p className="text-muted-foreground font-mono text-sm">
            {address.slice(0, 6)}...{address.slice(-4)}
          </p>
        </div>
        <Badge 
          variant="outline" 
          className={cn("gap-2", getTradingStyleColor(tradingStyle))}
        >
          {getTradingStyleIcon(tradingStyle)}
          {formatTradingStyle(tradingStyle)}
        </Badge>
      </div>

      {/* Risk Score & Overview */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-lg">
              <Shield className="h-5 w-5" />
              Risk Assessment
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Risk Score</span>
                <span className={cn("font-semibold", getRiskColor(riskScore))}>
                  {riskScore.toFixed(0)}/100
                </span>
              </div>
              <Progress 
                value={riskScore} 
                className="h-2"
              />
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>Conservative</span>
                <span>Moderate</span>
                <span>Aggressive</span>
              </div>
            </div>
            <div className={cn("rounded-lg p-3", getRiskBgColor(riskScore))}>
              <p className="text-sm font-medium">
                {riskScore < 30 ? "Low Risk" : 
                 riskScore < 60 ? "Medium Risk" : "High Risk"}
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                {recommendations.riskLevel.charAt(0).toUpperCase() + recommendations.riskLevel.slice(1)} strategy recommended
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-lg">
              <BarChart3 className="h-5 w-5" />
              Performance Metrics
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Win Rate</span>
              <span className="font-semibold">{performanceMetrics.winRate.toFixed(1)}%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Avg Hold Time</span>
              <span className="font-semibold">{performanceMetrics.avgHoldTime.toFixed(0)} days</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Max Drawdown</span>
              <span className="font-semibold text-red-600">{performanceMetrics.maxDrawdown.toFixed(1)}%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Sharpe Ratio</span>
              <span className="font-semibold">{performanceMetrics.sharpeRatio.toFixed(2)}</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Behavioral Patterns */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="h-5 w-5" />
            Behavioral Patterns
          </CardTitle>
          <CardDescription>
            Analysis of trading behavior and preferences
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-3">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Activity className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm font-medium">Activity Level</span>
              </div>
              <Badge 
                variant="outline"
                className={cn(
                  behavioralPatterns.activityLevel === 'high' ? 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-300' :
                  behavioralPatterns.activityLevel === 'medium' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-300' :
                  'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300'
                )}
              >
                {behavioralPatterns.activityLevel.charAt(0).toUpperCase() + behavioralPatterns.activityLevel.slice(1)}
              </Badge>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm font-medium">Market Timing</span>
              </div>
              <Badge variant="outline">
                {behavioralPatterns.marketTiming.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}
              </Badge>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Target className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm font-medium">Preferred Assets</span>
              </div>
              <div className="flex flex-wrap gap-1">
                {behavioralPatterns.preferredAssets.slice(0, 3).map((asset, index) => (
                  <Badge key={index} variant="secondary" className="text-xs">
                    {asset}
                  </Badge>
                ))}
                {behavioralPatterns.preferredAssets.length > 3 && (
                  <Badge variant="secondary" className="text-xs">
                    +{behavioralPatterns.preferredAssets.length - 3} more
                  </Badge>
                )}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Recommendations & Warnings */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <CheckCircle className="h-5 w-5 text-green-600" />
              Recommendations
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Suitable For:</p>
                <div className="flex flex-wrap gap-1 mt-2">
                  {recommendations.suitableFor.map((item, index) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      {item}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {recommendations.warnings.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <AlertTriangle className="h-5 w-5 text-yellow-600" />
                Warnings
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {recommendations.warnings.map((warning, index) => (
                  <Alert key={index}>
                    <AlertTriangle className="h-4 w-4" />
                    <AlertDescription className="text-sm">
                      {warning}
                    </AlertDescription>
                  </Alert>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
