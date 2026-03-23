import { render, screen, fireEvent, waitFor } from "@testing-library/react"
import "@testing-library/jest-dom/vitest"
import { vi } from "vitest"
import App from "../src/App"

beforeEach(() => {
  const store = {}

  global.localStorage = {
    getItem: (key) => store[key] || null,
    setItem: (key, value) => {
      store[key] = value
    },
    removeItem: (key) => delete store[key],
    clear: () => {
      for (let key in store) delete store[key]
    }
  }
})

afterEach(() => {
  vi.clearAllMocks()
})

test("loading", () => {
  global.fetch = vi.fn(() => new Promise(() => {}))
  render(<App />)
  expect(screen.getByText(/loading/i)).toBeInTheDocument()
})

test("error", async () => {
  global.fetch = vi.fn(() => Promise.reject())
  render(<App />)
  expect(await screen.findByText(/không tải được dữ liệu/i)).toBeInTheDocument()
})

test("render products", async () => {
  global.fetch = vi.fn(() =>
    Promise.resolve({
      ok: true,
      json: () =>
        Promise.resolve([{ id: 1, title: "iPhone", category: "phone" }])
    })
  )

  render(<App />)
  expect(await screen.findByText(/iphone/i)).toBeInTheDocument()
})

test("add product", async () => {
  global.fetch = vi.fn(() =>
    Promise.resolve({ ok: true, json: () => Promise.resolve([]) })
  )

  render(<App />)

  await screen.findByText(/khong co du lieu/i)

  fireEvent.change(screen.getByPlaceholderText("Name"), {
    target: { value: "Samsung" }
  })

  fireEvent.change(screen.getByPlaceholderText("Price"), {
    target: { value: "1000" }
  })

  fireEvent.click(screen.getByText("Add"))

  expect(await screen.findByText(/samsung/i)).toBeInTheDocument()
})

test("search product", async () => {
  global.fetch = vi.fn(() =>
    Promise.resolve({
      ok: true,
      json: () =>
        Promise.resolve([{ id: 1, title: "iPhone", category: "phone" }])
    })
  )

  render(<App />)

  const input = await screen.findByPlaceholderText("Search ...")

  fireEvent.change(input, {
    target: { value: "iphone" }
  })

  expect(await screen.findByText(/iphone/i)).toBeInTheDocument()
})

test("delete product", async () => {
  global.fetch = vi.fn(() =>
    Promise.resolve({
      ok: true,
      json: () =>
        Promise.resolve([{ id: 1, title: "iPhone", category: "phone" }])
    })
  )

  render(<App />)

  await screen.findByText(/iphone/i)

  fireEvent.click(screen.getByText("Delete"))

  await waitFor(() => {
    expect(screen.queryByText(/iphone/i)).not.toBeInTheDocument()
  })
})