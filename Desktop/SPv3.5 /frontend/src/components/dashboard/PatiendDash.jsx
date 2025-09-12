import { Calendar, MessageCircle, BookOpen, Brain, Shield, Clock } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';

const PatientDashboard = () => {
  const upcomingSessions = [
    {
      id: 1,
      therapist: 'Dr. Sarah Chen',
      date: '2024-01-15',
      time: '2:00 PM',
      type: 'Video Session',
      specialty: 'Anxiety & Depression'
    },
    {
      id: 2,
      therapist: 'Dr. Michael Rodriguez',
      date: '2024-01-18',
      time: '10:00 AM',
      type: 'Chat Session',
      specialty: 'CBT Therapy'
    }
  ];

  const journalEntries = [
    { date: '2024-01-10', mood: 'Good', entries: 3 },
    { date: '2024-01-11', mood: 'Fair', entries: 2 },
    { date: '2024-01-12', mood: 'Excellent', entries: 4 },
  ];

  return (
    <div className="min-h-screen bg-surface">
      <div className="container max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Welcome back!</h1>
          <p className="text-muted-foreground">Your mental health journey continues here.</p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="shadow-card">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Next Session</p>
                  <p className="text-2xl font-bold text-foreground">Today</p>
                </div>
                <Clock className="w-8 h-8 text-primary" />
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-card">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Journal Streak</p>
                  <p className="text-2xl font-bold text-foreground">7 days</p>
                </div>
                <BookOpen className="w-8 h-8 text-accent" />
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-card">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Session Credits</p>
                  <p className="text-2xl font-bold text-foreground">12</p>
                </div>
                <Shield className="w-8 h-8 text-success" />
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-card">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">AI Insights</p>
                  <p className="text-2xl font-bold text-foreground">3 new</p>
                </div>
                <Brain className="w-8 h-8 text-primary-light" />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-8">
            {/* Upcoming Sessions */}
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-primary" />
                  Upcoming Sessions
                </CardTitle>
                <CardDescription>
                  Your scheduled therapy appointments
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {upcomingSessions.map((session) => (
                  <div key={session.id} className="flex items-center justify-between p-4 rounded-lg bg-surface border border-border/50">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h4 className="font-semibold text-foreground">{session.therapist}</h4>
                        <Badge variant="secondary">{session.type}</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{session.specialty}</p>
                      <p className="text-sm text-muted-foreground">{session.date} at {session.time}</p>
                    </div>
                    <Button size="sm" className="shadow-soft">
                      Join Session
                    </Button>
                  </div>
                ))}
                <Button variant="outline" className="w-full">
                  Book New Session
                </Button>
              </CardContent>
            </Card>

            {/* AI Journal Assistant */}
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Brain className="w-5 h-5 text-accent" />
                  AI Journal Assistant
                </CardTitle>
                <CardDescription>
                  Reflect on your thoughts and emotions with guided prompts
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 rounded-lg bg-gradient-card border border-border/50">
                  <h4 className="font-medium text-foreground mb-2">Today's Reflection</h4>
                  <p className="text-sm text-muted-foreground mb-4">
                    "How are you feeling right now, and what thoughts are going through your mind?"
                  </p>
                  <Button size="sm" className="shadow-soft">
                    Start Journaling
                  </Button>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {journalEntries.map((entry, index) => (
                    <div key={index} className="text-center p-3 rounded-lg bg-muted/30">
                      <p className="text-xs text-muted-foreground">{entry.date}</p>
                      <p className="text-sm font-medium text-foreground">{entry.mood}</p>
                      <p className="text-xs text-muted-foreground">{entry.entries} entries</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column */}
          <div className="space-y-8">
            {/* Messages */}
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageCircle className="w-5 h-5 text-primary" />
                  Messages
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="p-3 rounded-lg bg-surface border border-border/50">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center">
                      <span className="text-xs font-medium text-primary">SC</span>
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-foreground">Dr. Sarah Chen</p>
                      <p className="text-xs text-muted-foreground">2 min ago</p>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Thank you for sharing your progress. Let's discuss coping strategies in our next session.
                  </p>
                </div>
                <Button variant="outline" size="sm" className="w-full">
                  View All Messages
                </Button>
              </CardContent>
            </Card>

            {/* Privacy Status */}
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="w-5 h-5 text-success" />
                  Privacy Status
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-foreground">DID Identity</span>
                  <Badge variant="outline" className="text-success border-success/30">Active</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-foreground">Data Encryption</span>
                  <Badge variant="outline" className="text-success border-success/30">Enabled</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-foreground">Blockchain Backup</span>
                  <Badge variant="outline" className="text-success border-success/30">Synced</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PatientDashboard;
