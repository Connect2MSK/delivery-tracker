import { http, HttpResponse } from "msw";

const projects = [
  {
    id: "p1",
    name: "Atlas",
    client: "Acme",
    manager: { id: "u2", name: "Priya" },
    startDate: "2025-10-01",
    endDate: "2026-01-31",
    status: "Green",
  },
  {
    id: "p2",
    name: "Orion",
    client: "Beta",
    manager: { id: "u3", name: "Vikram" },
    startDate: "2025-09-15",
    endDate: "2026-03-30",
    status: "Amber",
  },
];

const tasks = [
  {
    id: "t1",
    projectId: "p1",
    name: "Build Orders API",
    expectedDate: "2025-11-30",
    revisedDate: "2025-12-05",
    status: "InProgress",
    technologies: ["BE", "DB"],
    assignees: ["Asha"],
  },
  {
    id: "t2",
    projectId: "p1",
    name: "Checkout UI",
    expectedDate: "2025-12-15",
    status: "InProgress",
    technologies: ["FE"],
    assignees: ["Rahul"],
  },
];

export const handlers = [
  http.get("/api/projects", () => HttpResponse.json(projects)),
  http.post("/api/projects", async ({ request }) => {
    const body = await request.json();
    const p = { id: crypto.randomUUID(), ...body };
    projects.push(p as any);
    return HttpResponse.json(p, { status: 201 });
  }),
  http.get("/api/tasks", ({ request }) => {
    const url = new URL(request.url);
    const projectId = url.searchParams.get("projectId");
    const data = projectId
      ? tasks.filter((t) => t.projectId === projectId)
      : tasks;
    return HttpResponse.json(data);
  }),
  // add milestones, status, alerts, users, etc.
];
