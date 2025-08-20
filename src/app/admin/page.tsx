import { PageHeader } from "@/components/shared/page-header";
import { GlassCard, GlassCardContent, GlassCardHeader, GlassCardTitle, GlassCardDescription } from "@/components/shared/glass-card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { AnalyticsChart } from "@/components/admin/analytics-chart";
import { Badge } from "@/components/ui/badge";

const reviewQueue = [
  {
    userId: "USR-001",
    aadhaar: "**** **** 1234",
    voterId: "ABC1234567",
    submittedAt: "2023-10-27 09:15 AM",
    reason: "Possible photo mismatch."
  },
  {
    userId: "USR-002",
    aadhaar: "**** **** 5678",
    voterId: "DEF8765432",
    submittedAt: "2023-10-27 08:30 AM",
    reason: "Address discrepancy."
  },
  {
    userId: "USR-003",
    aadhaar: "**** **** 9012",
    voterId: "GHI1357924",
    submittedAt: "2023-10-26 11:00 PM",
    reason: "Unclear document scan."
  }
];

export default function AdminPage() {
  return (
    <div>
      <PageHeader
        title="Admin Panel"
        description="Manage verification requests and monitor platform analytics from this central hub."
      />
      <GlassCard>
        <Tabs defaultValue="queue">
          <div className="p-6">
            <TabsList>
              <TabsTrigger value="queue">Review Queue <Badge className="ml-2">{reviewQueue.length}</Badge></TabsTrigger>
              <TabsTrigger value="analytics">Fraud Analytics</TabsTrigger>
            </TabsList>
          </div>
          
          <TabsContent value="queue" className="p-6 pt-0">
             <GlassCardTitle>Pending Verifications</GlassCardTitle>
             <GlassCardDescription className="mb-4">Review and take action on submissions requiring manual verification.</GlassCardDescription>
             <div className="rounded-lg border">
                <Table>
                <TableHeader>
                    <TableRow>
                    <TableHead>User ID</TableHead>
                    <TableHead>Aadhaar</TableHead>
                    <TableHead>Voter ID</TableHead>
                    <TableHead>Submitted At</TableHead>
                    <TableHead>Reason for Flag</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {reviewQueue.map((item) => (
                    <TableRow key={item.userId}>
                        <TableCell className="font-medium">{item.userId}</TableCell>
                        <TableCell>{item.aadhaar}</TableCell>
                        <TableCell>{item.voterId}</TableCell>
                        <TableCell>{item.submittedAt}</TableCell>
                        <TableCell>{item.reason}</TableCell>
                        <TableCell className="text-right space-x-2">
                            <Button variant="secondary" size="sm">Approve</Button>
                            <Button variant="destructive" size="sm">Reject</Button>
                        </TableCell>
                    </TableRow>
                    ))}
                </TableBody>
                </Table>
            </div>
          </TabsContent>

          <TabsContent value="analytics" className="p-6 pt-0">
            <GlassCardTitle>Verification Analytics</GlassCardTitle>
            <GlassCardDescription className="mb-4">Monthly trends for successful verifications versus flagged fraud attempts.</GlassCardDescription>
            <AnalyticsChart />
          </TabsContent>
        </Tabs>
      </GlassCard>
    </div>
  );
}
