import { expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { Route } from "@/routes/regenerativo";

vi.mock("@tanstack/react-router", () => ({
  createFileRoute: () => (options: object) => ({ options }),
  Link: "a",
}));

it("incluye las observaciones elegidas en ambos enlaces de asesoría", () => {
  const Page = Route.options.component!;
  render(<Page />);
  const textos = () =>
    screen
      .getAllByRole("link", { name: /WhatsApp/ })
      .map((a) => new URL((a as HTMLAnchorElement).href).searchParams.get("text"));
  expect(textos()).toHaveLength(2);
  expect(textos()[0]).not.toContain("Cultivo:");
  const agua = screen.getByLabelText("Agua estancada");
  fireEvent.click(agua);
  fireEvent.click(screen.getByLabelText("Suelo duro o con costra"));
  fireEvent.change(screen.getByLabelText("Cultivo"), { target: { value: "Maíz & frijol" } });
  fireEvent.change(screen.getByLabelText("Municipio y estado"), {
    target: { value: "Delicias, Chihuahua" },
  });
  fireEvent.change(screen.getByLabelText("¿Qué más has notado?"), {
    target: { value: "Surco #3" },
  });
  expect(textos()[0]).toContain("Agua estancada, Suelo duro");
  fireEvent.click(agua);
  for (const texto of textos()) {
    expect(texto).not.toContain("Agua estancada");
    expect(texto).toContain("Suelo duro");
    expect(texto).toContain("Maíz & frijol");
    expect(texto).toContain("Delicias, Chihuahua");
    expect(texto).toContain("Surco #3");
  }
});
