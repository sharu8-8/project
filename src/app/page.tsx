import { Button } from "@/components/ui/button";
import Link from "next/link";
import Logo from "@/components/logo";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { MessageSquare } from "lucide-react";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8 bg-background">
      <Card className="w-full max-w-md shadow-xl">
        <CardHeader className="text-center">
          <div className="flex justify-center items-center mb-4">
            <Logo />
          </div>
          <CardTitle className="text-3xl font-bold">Welcome to ChatWave</CardTitle>
          <CardDescription className="text-muted-foreground">
            Connect and communicate in real-time.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col items-center justify-center p-6">
          <MessageSquare className="w-24 h-24 text-primary mb-6" />
          <p className="text-center text-muted-foreground">
            Join private and group chats, see who's online, and experience seamless communication with AI-powered moderation.
          </p>
        </CardContent>
        <CardFooter className="flex flex-col sm:flex-row gap-4">
          <Button asChild className="w-full" size="lg">
            <Link href="/login">Login</Link>
          </Button>
          <Button asChild variant="outline" className="w-full" size="lg">
            <Link href="/register">Register</Link>
          </Button>
        </CardFooter>
      </Card>
    </main>
  );
}
