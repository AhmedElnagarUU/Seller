import { Types } from "mongoose";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { env } from "@/shared/config/env";
import { setTestNow } from "@/shared/lib/clock";
import { fakeEmailSender } from "@/shared/test/fakes/fake-email-sender";
import type { ProjectRequestStatus } from "@/features/projects/project-request.constants";
import { ProjectRequestModel } from "@/features/projects/project-request.model";
import {
  countNewRequests,
  createProjectRequest,
  getProjectRequest,
  listProjectRequests,
  updateProjectRequestStatus,
} from "@/features/projects/project-request.service";
import type { ProjectRequestInput } from "@/features/projects/project-request.types";

const NOW = new Date("2026-11-10T10:00:00Z");
const HOUR_MS = 60 * 60 * 1000;
const RATE_LIMIT_TEXT = "Too many requests. Please try again later.";
const NOT_FOUND = "Request not found.";

const INPUT: ProjectRequestInput = {
  name: "Ann Smith",
  email: "ann@example.com",
  company: "Bakery Ltd",
  projectType: "new-theme",
  budget: "500-1500",
  timeline: "1-month",
  websiteUrl: "https://bakery.example.com",
  message: "I need a theme for my bakery.\nWith a shop page.",
};

const HUMAN = { ip: "1.2.3.4", honeypot: "" };

beforeEach(() => {
  setTestNow(NOW);
});

type RowOverrides = Partial<{ name: string; status: ProjectRequestStatus; ip: string; createdAt: Date }>;

async function insertRow(overrides: RowOverrides = {}) {
  return ProjectRequestModel.create({ ...INPUT, ip: "9.9.9.9", ...overrides });
}

describe("createProjectRequest", () => {
  it("saves the request with status new and emails SUPPORT_EMAIL with reply-to the visitor", async () => {
    const { id } = await createProjectRequest(INPUT, HUMAN);

    const rows = await ProjectRequestModel.find().lean();
    expect(rows).toHaveLength(1);
    expect(rows[0]?._id.toString()).toBe(id);
    expect(rows[0]?.status).toBe("new");
    expect(rows[0]?.name).toBe("Ann Smith");
    expect(rows[0]?.email).toBe("ann@example.com");
    expect(rows[0]?.message).toBe("I need a theme for my bakery.\nWith a shop page.");
    expect(rows[0]?.ip).toBe("1.2.3.4");
    expect(fakeEmailSender.sent).toHaveLength(1);
    const email = fakeEmailSender.sent[0];
    expect(email?.to).toBe(env.SUPPORT_EMAIL);
    expect(email?.replyTo).toBe("ann@example.com");
    expect(email?.subject).toBe("New project request from Ann Smith");
    expect(email?.templateName).toBe("ProjectRequestEmail");
    expect(email?.text).toContain("Budget: $500 – $1,500");
    expect(email?.text).toContain("I need a theme for my bakery.");
  });

  it("a filled honeypot saves nothing and sends nothing but returns success", async () => {
    const result = await createProjectRequest(INPUT, { ip: "1.2.3.4", honeypot: "http://spam.example.com" });

    expect(result).toEqual({ id: null });
    expect(await ProjectRequestModel.countDocuments()).toBe(0);
    expect(fakeEmailSender.sent).toHaveLength(0);
  });

  it("the 4th request from one IP within an hour is refused with the rate-limit message", async () => {
    for (let index = 0; index < 3; index += 1) {
      await createProjectRequest(INPUT, HUMAN);
    }

    await expect(createProjectRequest(INPUT, HUMAN)).rejects.toMatchObject({
      code: "RATE_LIMITED",
      message: RATE_LIMIT_TEXT,
    });

    expect(await ProjectRequestModel.countDocuments()).toBe(3);
    expect(fakeEmailSender.sent).toHaveLength(3);
  });

  it("does not block another IP, and allows the same IP again after an hour", async () => {
    for (let index = 0; index < 3; index += 1) {
      await insertRow({ ip: HUMAN.ip, createdAt: NOW });
    }

    await createProjectRequest(INPUT, { ip: "5.6.7.8", honeypot: "" });
    setTestNow(new Date(NOW.getTime() + HOUR_MS - 1000));
    await expect(createProjectRequest(INPUT, HUMAN)).rejects.toMatchObject({ code: "RATE_LIMITED" });
    setTestNow(new Date(NOW.getTime() + HOUR_MS + 1000));
    await createProjectRequest(INPUT, HUMAN);

    expect(await ProjectRequestModel.countDocuments()).toBe(5);
  });

  it("still saves when the email sender fails", async () => {
    const consoleError = vi.spyOn(console, "error").mockImplementation(() => undefined);
    fakeEmailSender.failNext(new Error("EMAIL_SEND_FAILED"));

    const { id } = await createProjectRequest(INPUT, HUMAN);

    const rows = await ProjectRequestModel.find().lean();
    expect(rows).toHaveLength(1);
    expect(rows[0]?._id.toString()).toBe(id);
    expect(fakeEmailSender.sent).toHaveLength(0);
    expect(consoleError).toHaveBeenCalledWith("createProjectRequest email failed");
    consoleError.mockRestore();
  });
});

describe("listProjectRequests", () => {
  it("lists newest first, 20 per page", async () => {
    for (let index = 0; index < 25; index += 1) {
      await insertRow({ name: `Visitor ${index}`, createdAt: new Date(NOW.getTime() + index * 1000) });
    }

    const first = await listProjectRequests({ page: 1 });
    const second = await listProjectRequests({ page: 2 });

    expect(first.items).toHaveLength(20);
    expect(first.items[0]?.name).toBe("Visitor 24");
    expect(first.items[19]?.name).toBe("Visitor 5");
    expect(second.items.map((item) => item.name)).toEqual([
      "Visitor 4",
      "Visitor 3",
      "Visitor 2",
      "Visitor 1",
      "Visitor 0",
    ]);
    expect([first.total, first.totalPages, second.page]).toEqual([25, 2, 2]);
  });
});

describe("countNewRequests", () => {
  it("counts only new requests", async () => {
    await insertRow();
    await insertRow();
    await insertRow({ status: "replied" });
    await insertRow({ status: "closed" });

    expect(await countNewRequests()).toBe(2);
  });
});

describe("getProjectRequest", () => {
  it("returns the request without the ip, and null for an unknown or invalid id", async () => {
    const row = await insertRow();

    const found = await getProjectRequest(row._id.toString());

    expect(found?.name).toBe("Ann Smith");
    expect(found?.message).toBe(INPUT.message);
    expect(found).not.toHaveProperty("ip");
    expect(await getProjectRequest(new Types.ObjectId().toString())).toBeNull();
    expect(await getProjectRequest("not-an-id")).toBeNull();
  });
});

describe("updateProjectRequestStatus", () => {
  it("changes the status", async () => {
    const row = await insertRow();

    await updateProjectRequestStatus(row._id.toString(), "replied");

    const saved = await ProjectRequestModel.findById(row._id).lean();
    expect(saved?.status).toBe("replied");
  });

  it("refuses an unknown id with NOT_FOUND and changes nothing", async () => {
    const row = await insertRow();

    await expect(updateProjectRequestStatus(new Types.ObjectId().toString(), "closed")).rejects.toMatchObject({
      code: "NOT_FOUND",
      message: NOT_FOUND,
    });

    const saved = await ProjectRequestModel.findById(row._id).lean();
    expect(saved?.status).toBe("new");
  });
});
