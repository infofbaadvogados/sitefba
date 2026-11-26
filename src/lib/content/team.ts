import teamJson from "@/content/team.json";
import type { TeamMember } from "@/types/content";

const teamMembersData = teamJson as TeamMember[];

export function getTeamMembers(): TeamMember[] {
  return teamMembersData;
}

export function getLeadPartner(): TeamMember | undefined {
  return teamMembersData[0];
}

export function getAuthorNames(): string[] {
  return teamMembersData.map((member) => member.name);
}
