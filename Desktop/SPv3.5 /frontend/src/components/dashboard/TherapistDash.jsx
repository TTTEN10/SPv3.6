import { Calendar, Users, MessageCircle, Brain, DollarSign, Star } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Avatar, AvatarFallback } from '../ui/avatar';

const TherapistDashboard = () => {
  const todayAppointments = [
    {
      id: 1,
      patient: 'Anonymous Patient #1234',
      time: '9:00 AM',
      type: 'Video Session',
      status: 'Confirmed',
      notes: 'CBT session - anxiety management'
    },
    {
      id: 2,
      patient: 'Anonymous Patient #5678',
      time: '11:00 AM',
      type: 'Chat Session',
      status: 'Pending',
      notes: 'Follow-up on coping strategies'
    },
    {
      id: 3,
      patient: 'Anonymous Patient #9012',
      time: '2:00 PM',
      type: 'Video Session',
      status: 'Confirmed',
      notes: 'Initial consultation'
    }
  ];

  const recentMessages = [
    {
      id: 1,
      patient: 'Patient #1234',
      message: 'Thank you for the homework exercises. They\'ve been very helpful.',
      time: '5 min ago',
      unread: true
    },
    {
      id: 2,
      patient: 'Patient #5678',
      message: 'I had a challenging day today and used the breathing techniques we discussed.',
      time: '1 hour ago',
      unread: true
    },
    {
      id: 3,
      patient: 'Patient #9012',
      message: 'Looking forward to our session tomorrow.',
      time: '2 hours ago',
      unread: false
    }
  ];

  return (
    <div className="min-h-screen bg-surface">
      <div className="container max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Good morning, Dr. Chen!</h1>
          <p className="text-muted-foreground">You have 3 appointments scheduled for today.</p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-8">
          <Card className="shadow-card">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Today's Sessions</p>
                  <p className="text-2xl font-bold text-foreground">3</p>
                </div>
                <Calendar className="w-8 h-8 text-primary" />
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-card">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Active Patients</p>
                  <p className="text-2xl font-bold text-foreground">24</p>
                </div>
                <Users className="w-8 h-8 text-accent" />
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-card">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">New Messages</p>
                  <p className="text-2xl font-bold text-foreground">7</p>
                </div>
                <MessageCircle className="w-8 h-8 text-primary-light" />
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-card">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">This Month</p>
                  <p className="text-2xl font-bold text-foreground">$3,240</p>
                </div>
                <DollarSign className="w-8 h-8 text-success" />
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-card">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Rating</p>
                  <p className="text-2xl font-bold text-foreground">4.9</p>
                </div>
                <Star className="w-8 h-8 text-warning" />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-8">
            {/* Today's Appointments */}
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-primary" />
                  Today's Appointments
                </CardTitle>
                <CardDescription>
                  Your scheduled sessions for today
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {todayAppointments.map((appointment) => (
                  <div key={appointment.id} className="flex items-center justify-between p-4 rounded-lg bg-surface border border-border/50">
                    <div className="flex items-center gap-4">
                      <div className="text-center">
                        <p className="text-sm font-medium text-foreground">{appointment.time}</p>
                        <Badge 
                          variant={appointment.status === 'Confirmed' ? 'default' : 'secondary'}
                          className="text-xs"
                        >
                          {appointment.status}
                        </Badge>
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-foreground mb-1">{appointment.patient}</h4>
                        <p className="text-sm text-muted-foreground">{appointment.notes}</p>
                        <Badge variant="outline" className="text-xs mt-1">
                          {appointment.type}
                        </Badge>
                      </div>
                    </div>
                    <Button size="sm" className="shadow-soft">
                      {appointment.status === 'Confirmed' ? 'Start Session' : 'Review'}
                    </Button>
                  </div>
                ))}
                <Button variant="outline" className="w-full">
                  View Full Calendar
                </Button>
              </CardContent>
            </Card>

            {/* AI Assistant */}
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Brain className="w-5 h-5 text-accent" />
                  AI Assistant
                </CardTitle>
                <CardDescription>
                  Intelligent insights and session support
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 rounded-lg bg-gradient-card border border-border/50">
                  <h4 className="font-medium text-foreground mb-2">Session Preparation</h4>
                  <p className="text-sm text-muted-foreground mb-4">
                    Patient #1234 has been consistently using anxiety management techniques. 
                    Consider exploring advanced CBT methods in today's session.
                  </p>
                  <Button size="sm" variant="outline">
                    View Full Analysis
                  </Button>
                </div>
                
                <div className="p-4 rounded-lg bg-accent/5 border border-accent/20">
                  <h4 className="font-medium text-foreground mb-2">Progress Summary</h4>
                  <p className="text-sm text-muted-foreground mb-4">
                    3 patients showed significant improvement this week. 
                    AI-generated progress reports are ready for review.
                  </p>
                  <Button size="sm" variant="outline">
                    Generate Reports
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column */}
          <div className="space-y-8">
            {/* Recent Messages */}
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageCircle className="w-5 h-5 text-primary" />
                  Recent Messages
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {recentMessages.map((message) => (
                  <div key={message.id} className={`p-3 rounded-lg border ${
                    message.unread 
                      ? 'bg-primary/5 border-primary/20' 
                      : 'bg-surface border-border/50'
                  }`}>
                    <div className="flex items-center gap-3 mb-2">
                      <Avatar className="w-8 h-8">
                        <AvatarFallback className="text-xs bg-muted">
                          {message.patient.split('#')[1]?.slice(0, 2) || 'P'}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-foreground">{message.patient}</p>
                        <p className="text-xs text-muted-foreground">{message.time}</p>
                      </div>
                      {message.unread && (
                        <div className="w-2 h-2 bg-primary rounded-full"></div>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {message.message}
                    </p>
                  </div>
                ))}
                <Button variant="outline" size="sm" className="w-full">
                  View All Messages
                </Button>
              </CardContent>
            </Card>

            {/* Credentials Status */}
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Badge className="w-5 h-5 p-0">✓</Badge>
                  Credential Status
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-foreground">License Verification</span>
                  <Badge variant="outline" className="text-success border-success/30">Verified</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-foreground">Blockchain Record</span>
                  <Badge variant="outline" className="text-success border-success/30">Active</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-foreground">Background Check</span>
                  <Badge variant="outline" className="text-success border-success/30">Cleared</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TherapistDashboard;
