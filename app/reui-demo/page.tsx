'use client'

import { ArrowRight, Star, Zap, Heart, Info, AlertCircle, CheckCircle, XCircle } from 'lucide-react'
import { Button } from '@/components/ui/reui/button'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/reui/card'
import { Alert, AlertTitle, AlertDescription, AlertIcon } from '@/components/ui/reui/alert'
import { Badge } from '@/components/ui/reui/badge'
import { Progress } from '@/components/ui/reui/progress'
import { Skeleton } from '@/components/ui/reui/skeleton'
import { Separator } from '@/components/ui/reui/separator'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/reui/tabs'
import { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider } from '@/components/ui/reui/tooltip'
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from '@/components/ui/reui/accordion'

export default function ReUIDemoPage() {
  return (
    <main className="container py-10">
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-secondary mb-4">ReUI Design System Demo</h1>
          <p className="text-xl text-muted-foreground">
            Testing the ReUI components with our brand colors
          </p>
        </div>

        {/* Button Variants */}
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold text-secondary">Button Variants</h2>
          <div className="flex flex-wrap gap-4">
            <Button variant="default">Default</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="link">Link</Button>
            <Button variant="reui">
              <Zap className="w-4 h-4 mr-2" />
              ReUI Style
            </Button>
          </div>
        </section>

        {/* Card Examples */}
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold text-secondary">Card Components</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Insurance Coverage</CardTitle>
                <CardDescription>
                  Comprehensive protection for your needs
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Get the right coverage with our expert guidance and competitive rates.
                </p>
                <Button variant="reui" size="sm">
                  Learn More
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>24/7 Support</CardTitle>
                <CardDescription>
                  Always here when you need us
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Our dedicated team is available round the clock to assist you.
                </p>
                <Button variant="outline" size="sm">
                  Contact Support
                  <Heart className="w-4 h-4 ml-2" />
                </Button>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Color Palette Display */}
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold text-secondary">Brand Color Palette</h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-lg mx-auto mb-2"></div>
              <p className="text-sm font-medium">Primary</p>
              <p className="text-xs text-muted-foreground">#73103E</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-secondary rounded-lg mx-auto mb-2"></div>
              <p className="text-sm font-medium">Secondary</p>
              <p className="text-xs text-muted-foreground">#110273</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-accent rounded-lg mx-auto mb-2"></div>
              <p className="text-sm font-medium">Accent</p>
              <p className="text-xs text-muted-foreground">#5246A6</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-muted rounded-lg mx-auto mb-2 border"></div>
              <p className="text-sm font-medium">Muted</p>
              <p className="text-xs text-muted-foreground">#F2F2F2</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-destructive rounded-lg mx-auto mb-2"></div>
              <p className="text-sm font-medium">Destructive</p>
              <p className="text-xs text-muted-foreground">#ef4444</p>
            </div>
          </div>
        </section>

        {/* Alert Components */}
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold text-secondary">Alert Components</h2>
          <div className="space-y-4">
            <Alert>
              <AlertIcon variant="info" />
              <AlertTitle>Information</AlertTitle>
              <AlertDescription>
                This is an informational alert with important details about your insurance coverage.
              </AlertDescription>
            </Alert>
            
            <Alert variant="success">
              <AlertIcon variant="success" />
              <AlertTitle>Success!</AlertTitle>
              <AlertDescription>
                Your insurance policy has been successfully updated.
              </AlertDescription>
            </Alert>
            
            <Alert variant="warning">
              <AlertIcon variant="warning" />
              <AlertTitle>Warning</AlertTitle>
              <AlertDescription>
                Please review your policy details before proceeding.
              </AlertDescription>
            </Alert>
            
            <Alert variant="destructive">
              <AlertIcon variant="destructive" />
              <AlertTitle>Error</AlertTitle>
              <AlertDescription>
                There was an issue processing your request. Please try again.
              </AlertDescription>
            </Alert>
          </div>
        </section>

        {/* Badge Components */}
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold text-secondary">Badge Components</h2>
          <div className="flex flex-wrap gap-4">
            <Badge variant="default">Default</Badge>
            <Badge variant="secondary">Secondary</Badge>
            <Badge variant="destructive">Destructive</Badge>
            <Badge variant="outline">Outline</Badge>
            <Badge variant="success">Success</Badge>
            <Badge variant="warning">Warning</Badge>
            <Badge variant="info">Info</Badge>
            <Badge variant="reui">ReUI Style</Badge>
          </div>
        </section>

        {/* Progress Components */}
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold text-secondary">Progress Components</h2>
          <div className="space-y-4">
            <div>
              <p className="text-sm mb-2">Default Progress</p>
              <Progress value={33} />
            </div>
            <div>
              <p className="text-sm mb-2">Primary Progress</p>
              <Progress value={66} variant="primary" />
            </div>
            <div>
              <p className="text-sm mb-2">Success Progress</p>
              <Progress value={90} variant="success" />
            </div>
          </div>
        </section>

        {/* Skeleton Components */}
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold text-secondary">Skeleton Components</h2>
          <div className="space-y-4">
            <div className="flex items-center space-x-4">
              <Skeleton className="h-12 w-12 rounded-full" />
              <div className="space-y-2">
                <Skeleton className="h-4 w-[250px]" />
                <Skeleton className="h-4 w-[200px]" />
              </div>
            </div>
            <Skeleton className="h-[125px] w-full rounded-xl" />
          </div>
        </section>

        {/* Separator Components */}
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold text-secondary">Separator Components</h2>
          <div className="space-y-4">
            <div className="text-center">
              <p className="text-sm text-muted-foreground">Above separator</p>
              <Separator className="my-4" />
              <p className="text-sm text-muted-foreground">Below separator</p>
            </div>
            <div className="flex items-center space-x-4">
              <p className="text-sm text-muted-foreground">Left</p>
              <Separator orientation="vertical" />
              <p className="text-sm text-muted-foreground">Right</p>
            </div>
          </div>
        </section>

        {/* Tabs Components */}
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold text-secondary">Tabs Components</h2>
          <Tabs defaultValue="account" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="account">Account</TabsTrigger>
              <TabsTrigger value="password">Password</TabsTrigger>
              <TabsTrigger value="settings">Settings</TabsTrigger>
            </TabsList>
            <TabsContent value="account" className="mt-4">
              <Card>
                <CardHeader>
                  <CardTitle>Account Information</CardTitle>
                  <CardDescription>
                    Manage your account settings and preferences.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    This is where your account information would be displayed.
                  </p>
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="password" className="mt-4">
              <Card>
                <CardHeader>
                  <CardTitle>Password</CardTitle>
                  <CardDescription>
                    Change your password here.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Password change form would go here.
                  </p>
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="settings" className="mt-4">
              <Card>
                <CardHeader>
                  <CardTitle>Settings</CardTitle>
                  <CardDescription>
                    Configure your application settings.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Settings configuration would go here.
                  </p>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </section>

        {/* Tooltip Components */}
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold text-secondary">Tooltip Components</h2>
          <TooltipProvider>
            <div className="flex gap-4">
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="outline">Hover for tooltip</Button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>This is a helpful tooltip!</p>
                </TooltipContent>
              </Tooltip>
              
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="outline">Another tooltip</Button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>Tooltips provide additional context</p>
                </TooltipContent>
              </Tooltip>
            </div>
          </TooltipProvider>
        </section>

        {/* Accordion Components */}
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold text-secondary">Accordion Components</h2>
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1">
              <AccordionTrigger>What insurance coverage do I need?</AccordionTrigger>
              <AccordionContent>
                The coverage you need depends on your specific situation. We recommend starting with basic liability coverage and then adding additional protection based on your assets and risk factors.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger>How do I file a claim?</AccordionTrigger>
              <AccordionContent>
                To file a claim, contact our claims department immediately. You can call us, use our online portal, or visit one of our offices. We'll guide you through the entire process.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3">
              <AccordionTrigger>What factors affect my premium?</AccordionTrigger>
              <AccordionContent>
                Several factors affect your premium including your driving record, age, location, type of vehicle, coverage limits, and deductible amounts. We'll help you find the best rates.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </section>

        {/* Interactive Demo */}
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold text-secondary">Interactive Demo</h2>
          <Card className="bg-gradient-to-r from-primary/5 to-accent/5">
            <CardContent className="p-6">
              <div className="text-center space-y-4">
                <Star className="w-12 h-12 text-primary mx-auto" />
                <h3 className="text-xl font-semibold text-secondary">
                  Ready to Experience ReUI?
                </h3>
                <p className="text-muted-foreground">
                  This design system combines modern UI patterns with our brand identity.
                </p>
                <div className="flex gap-4 justify-center">
                  <Button variant="reui">
                    Get Started
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                  <Button variant="outline">
                    View Components
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>
      </div>
    </main>
  )
}
