import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { BookmarkPlus, Search, FolderOpen, Shield } from "lucide-react";

export default function Landing() {
  return (
    <div className="min-h-screen bg-background">
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-background" />
        
        <div className="relative max-w-7xl mx-auto px-6 pt-20 pb-16 sm:pt-32 sm:pb-24">
          <div className="text-center">
            <div className="mb-6 inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full">
              <div className="h-2 w-2 rounded-full bg-primary animate-pulse" />
              <span className="text-sm font-medium text-foreground">Your Personal Link Manager</span>
            </div>
            
            <h1 className="text-4xl sm:text-6xl font-bold text-foreground mb-6 leading-tight">
              Organize Your<br />
              <span className="text-primary">Digital World</span>
            </h1>
            
            <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
              Store, categorize, and visually organize all your favorite links in one beautiful place.
              Never lose track of important resources again.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link href="/register">
                <Button size="lg" className="text-base px-8" data-testid="link-get-started">
                  Get Started Free
                </Button>
              </Link>
              <Link href="/login">
                <Button size="lg" variant="outline" className="text-base px-8" data-testid="link-login">
                  Sign In
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-16 sm:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="p-6 hover-elevate transition-all">
            <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
              <BookmarkPlus className="h-6 w-6 text-primary" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">Save Anything</h3>
            <p className="text-sm text-muted-foreground">
              Quickly save links with images, titles, and descriptions to build your personal collection.
            </p>
          </Card>

          <Card className="p-6 hover-elevate transition-all">
            <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
              <FolderOpen className="h-6 w-6 text-primary" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">Organize by Category</h3>
            <p className="text-sm text-muted-foreground">
              Group your links into categories like AI, Design, Tools, and more for easy access.
            </p>
          </Card>

          <Card className="p-6 hover-elevate transition-all">
            <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
              <Search className="h-6 w-6 text-primary" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">Find Instantly</h3>
            <p className="text-sm text-muted-foreground">
              Use powerful search and filters to find exactly what you need in seconds.
            </p>
          </Card>

          <Card className="p-6 hover-elevate transition-all">
            <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
              <Shield className="h-6 w-6 text-primary" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">Private & Secure</h3>
            <p className="text-sm text-muted-foreground">
              Your links are completely private and accessible only to you with secure authentication.
            </p>
          </Card>
        </div>
      </div>
    </div>
  );
}
