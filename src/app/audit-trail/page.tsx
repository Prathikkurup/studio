import { PageHeader } from "@/components/shared/page-header";
import { GlassCard, GlassCardContent, GlassCardHeader, GlassCardTitle } from "@/components/shared/glass-card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, Hourglass, XCircle } from "lucide-react";

const auditLogs = [
  {
    txId: "0x1a2b...c3d4",
    timestamp: "2023-10-27 10:30 AM",
    status: "Verified",
    details: "Aadhaar and VoterID match confirmed."
  },
  {
    txId: "0x5e6f...g7h8",
    timestamp: "2023-10-27 09:15 AM",
    status: "Pending",
    details: "Manual review required."
  },
  {
    txId: "0x9i0j...k1l2",
    timestamp: "2023-10-26 05:45 PM",
    status: "Failed",
    details: "Data mismatch found."
  },
  {
    txId: "0x3m4n...o5p6",
    timestamp: "2023-10-26 03:20 PM",
    status: "Verified",
    details: "Aadhaar and VoterID match confirmed."
  },
    {
    txId: "0x7q8r...s9t0",
    timestamp: "2023-10-25 11:00 AM",
    status: "Verified",
    details: "Aadhaar and VoterID match confirmed."
  },
];

const StatusBadge = ({ status }: { status: string }) => {
  switch (status) {
    case 'Verified':
      return <Badge className="bg-accent/20 text-accent-foreground border-accent hover:bg-accent/30"><CheckCircle className="mr-2 h-4 w-4 text-accent"/>Verified</Badge>;
    case 'Pending':
      return <Badge variant="secondary" className="bg-yellow-500/20 text-yellow-700 border-yellow-500 hover:bg-yellow-500/30"><Hourglass className="mr-2 h-4 w-4 text-yellow-600"/>Pending</Badge>;
    case 'Failed':
      return <Badge variant="destructive"><XCircle className="mr-2 h-4 w-4"/>Failed</Badge>;
    default:
      return <Badge variant="outline">{status}</Badge>;
  }
};


export default function AuditTrailPage() {
  return (
    <div>
      <PageHeader
        title="Audit Trail"
        description="A transparent and immutable log of all verification activities on the D-Identity blockchain."
      />
      <GlassCard>
        <GlassCardHeader>
          <GlassCardTitle>Verification Records</GlassCardTitle>
        </GlassCardHeader>
        <GlassCardContent>
          <div className="rounded-lg border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[200px]">Transaction ID</TableHead>
                  <TableHead>Timestamp</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Details</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {auditLogs.map((log) => (
                  <TableRow key={log.txId}>
                    <TableCell className="font-mono text-sm font-medium text-primary truncate">{log.txId}</TableCell>
                    <TableCell>{log.timestamp}</TableCell>
                    <TableCell><StatusBadge status={log.status} /></TableCell>
                    <TableCell>{log.details}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </GlassCardContent>
      </GlassCard>
    </div>
  );
}
