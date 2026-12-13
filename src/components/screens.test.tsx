// @vitest-environment jsdom
// Screen tests, written BEFORE the ticket-5 restyle: if the restyle breaks a
// button or a message, these fail. Server actions are replaced with fakes.
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { createCard } from "@/app/actions";
import { AddCardForm } from "./AddCardForm";
import { StudyButton } from "./StudyButton";
import { StudySession, type StudyCard } from "./StudySession";

vi.mock("@/app/actions", () => ({
  createCard: vi.fn(),
  saveAnswer: vi.fn(async () => ({ ok: true, box: 2 })),
}));

afterEach(() => {
  cleanup();
  vi.clearAllMocks();
});

const DECK_ID = "3f2b8a52-6f0e-4c5e-9d1a-0b7f6a2c9e41";
const cards: StudyCard[] = [{ id: "a7c1e2d4-1111-4a2b-8c3d-5e6f7a8b9c0d", front: "Capital of France?", back: "Paris", box: 1 }];

function renderStudy() {
  render(<StudySession deckName="Geography" deckHref={`/decks/${DECK_ID}`} cards={cards} />);
}

async function answer(text: string) {
  const user = userEvent.setup();
  await user.type(screen.getByLabelText("Your answer"), text);
  await user.click(screen.getByRole("button", { name: "Check" }));
}

describe("study screen", () => {
  it("shows the front and hides the back before Check", () => {
    renderStudy();
    expect(screen.getByText("Capital of France?")).toBeTruthy();
    expect(screen.queryByText("Paris")).toBeNull();
  });

  it("shows the correct back after Check", async () => {
    renderStudy();
    await answer("London");
    expect(screen.getByText("Paris")).toBeTruthy();
    expect(screen.getByText("Not quite")).toBeTruthy();
  });

  it('shows "I was right" only after a Not quite verdict', async () => {
    renderStudy();
    await answer("Paris.");
    expect(screen.getByText("Correct")).toBeTruthy();
    expect(screen.queryByRole("button", { name: "I was right" })).toBeNull();

    cleanup();
    renderStudy();
    await answer("Pariss");
    await userEvent.setup().click(screen.getByRole("button", { name: "I was right" }));
    expect(screen.getByText("Correct")).toBeTruthy();
  });
});

describe("deck screen", () => {
  it('disables Study on an empty deck and says "Add a card to start studying"', () => {
    render(<StudyButton deckId={DECK_ID} cardCount={0} />);
    const study = screen.getByRole("button", { name: "Study" }) as HTMLButtonElement;
    expect(study.disabled).toBe(true);
    expect(screen.getByText("Add a card to start studying")).toBeTruthy();
  });

  it("shows the error message the server returns for a card", async () => {
    vi.mocked(createCard).mockResolvedValue({
      front: "",
      back: "Paris",
      errors: { front: "Front is required" },
    });
    render(<AddCardForm deckId={DECK_ID} />);
    await userEvent.setup().click(screen.getByRole("button", { name: "Add card" }));
    expect(await screen.findByText("Front is required")).toBeTruthy();
  });

  it("gives every input on the add-card and study screens a label", () => {
    render(<AddCardForm deckId={DECK_ID} />);
    renderStudy();
    const inputs = screen.getAllByRole("textbox") as (HTMLInputElement | HTMLTextAreaElement)[];
    expect(inputs).toHaveLength(3); // front, back, your answer
    for (const input of inputs) expect(input.labels?.length).toBeGreaterThan(0);
  });
});
