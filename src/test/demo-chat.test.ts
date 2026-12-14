import { describe, expect, it } from "vitest";
import { canSend, createDemoReply } from "@/lib/demo-chat";

describe("demo chat rules", () => {
  it("blocks empty or whitespace-only messages", () => {
    expect(canSend("   ", false)).toBe(false);
    expect(canSend("hi", false)).toBe(true);
  });
  it("blocks sending while a reply is loading", () => {
    expect(canSend("hi", true)).toBe(false);
  });
  it("demo replies always say no AI model is connected", () => {
    expect(createDemoReply("hello", "SANJ Quick")).toContain("no AI model is connected");
  });
});
