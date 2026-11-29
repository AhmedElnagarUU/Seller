import { formatDate } from "@/shared/lib/dates";
import { Table, TableBody, TableCell, TableHead, TableHeaderCell, TableRow } from "@/shared/ui/Table";
import { TextLink } from "@/shared/ui/TextLink";
import { ProjectRequestStatusBadge } from "@/features/projects/components/admin/ProjectRequestStatusBadge";
import {
  PROJECT_BUDGET_LABELS,
  PROJECT_TIMELINE_LABELS,
  PROJECT_TYPE_LABELS,
} from "@/features/projects/project-request.constants";
import type { ProjectRequestListItemDTO } from "@/features/projects/project-request.types";

type ProjectRequestTableProps = {
  items: ProjectRequestListItemDTO[];
};

export function ProjectRequestTable({ items }: ProjectRequestTableProps) {
  return (
    <Table>
      <TableHead>
        <TableRow>
          <TableHeaderCell>Name</TableHeaderCell>
          <TableHeaderCell>Type</TableHeaderCell>
          <TableHeaderCell>Budget</TableHeaderCell>
          <TableHeaderCell>Timeline</TableHeaderCell>
          <TableHeaderCell>Status</TableHeaderCell>
          <TableHeaderCell>Received</TableHeaderCell>
        </TableRow>
      </TableHead>
      <TableBody>
        {items.map((item) => (
          <TableRow key={item.id}>
            <TableCell>
              <TextLink href={`/admin/requests/${item.id}`}>{item.name}</TextLink>
            </TableCell>
            <TableCell>{PROJECT_TYPE_LABELS[item.projectType]}</TableCell>
            <TableCell>{PROJECT_BUDGET_LABELS[item.budget]}</TableCell>
            <TableCell>{PROJECT_TIMELINE_LABELS[item.timeline]}</TableCell>
            <TableCell>
              <ProjectRequestStatusBadge status={item.status} />
            </TableCell>
            <TableCell>{formatDate(item.createdAt)}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
