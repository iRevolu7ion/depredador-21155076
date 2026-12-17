import { expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { Route } from "@/routes/nutricion";

vi.mock("@tanstack/react-router", () => ({
  createFileRoute: () => (options: object) => ({ options }),
  Link: "a",
}));

it("prepara la consulta en todos los enlaces sin sugerir productos", () => {
  const Page = Route.options.component!;
  render(<Page />);
  const mensajes = () =>
    screen
      .getAllByRole("link", { name: /WhatsApp/ })
      .map((link) => new URL((link as HTMLAnchorElement).href).searchParams.get("text"));
  expect(mensajes()).toHaveLength(3);
  expect(screen.queryByText("Kalan")).toBeNull();
  fireEvent.click(screen.getByLabelText("Chile"));
  expect(mensajes()[0]).toContain("Chile");
  fireEvent.click(screen.getByLabelText("Floración y cuajado"));
  for (const texto of mensajes())
    expect(texto).toContain("Chile. Quisiera consultar sobre floración y cuajado.");
  fireEvent.click(screen.getByLabelText("Otro cultivo"));
  fireEvent.change(screen.getByLabelText("Nombre del cultivo"), {
    target: { value: "Limón & café" },
  });
  expect(mensajes()[1]).toContain("Limón & café");
  fireEvent.click(screen.getByLabelText("Maíz"));
  expect(mensajes()[1]).not.toContain("Limón");
});
