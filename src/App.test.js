import { fireEvent, render, screen } from "@testing-library/react"
import App from "./App"

// test('testing image title', ()=>{
//   render(<App/>)
//   let text = screen.getByText(/this is for testing/i);
//   let title = screen.getByTitle(/image testing/i)
//   expect(text).toBeInTheDocument()
//   expect(title).toBeInTheDocument()
// })

// test("testing input box", () => {
//   render(<App />)
//   let textBox = screen.getByRole("textbox") // input
//   let inputPlaceholder = screen.getByPlaceholderText("Enter Username") // placeholder
//   expect(textBox).toBeInTheDocument()
//   expect(inputPlaceholder).toBeInTheDocument()
//   expect(textBox).toHaveAttribute("name", "username") // input attribute
//   expect(textBox).toHaveAttribute("id", "userId")
//   expect(textBox).toHaveAttribute("value", "Swati")
// })

// on change
// test("onchange", () => {
//   render(<App />)
//   let input = screen.getByRole("textbox") // input
//   fireEvent.change(input, { target: { value: "abc" } })
//   expect(input.value).toBe("abc test")
// })

// // on click
// describe("UI test cases group", ()=>{

//   test("test1", () => {
//     render(<App />)
//     let input = screen.getByRole("textbox") // input
//     fireEvent.change(input, { target: { value: "abc" } })
//     expect(input.value).toBe("abc test")
//   })

//   test("test2", () => {
//     render(<App />)
//     let input = screen.getByRole("textbox") // input
//     fireEvent.change(input, { target: { value: "abc" } })
//     expect(input.value).toBe("abc test")
//   })

//   describe("UI test cases group 1", ()=>{

//     test("test3", () => {
//       render(<App />)
//       let input = screen.getByRole("textbox") // input
//       fireEvent.change(input, { target: { value: "abc" } })
//       expect(input.value).toBe("abc test")
//     })

//     test("test4", () => {
//       render(<App />)
//       let input = screen.getByRole("textbox") // input
//       fireEvent.change(input, { target: { value: "abc" } })
//       expect(input.value).toBe("abc test")
//     })

//   })

// })

// beforeEach(()=>{
//   console.log("****Before Each")
// })

// beforeAll(()=>{
//   console.log("****Before All")
// })

// afterEach(()=>{
//   console.log("****After Each")
// })

// afterAll(()=>{
//   console.log("****After All")
// })

// test("on click", () => {
//   console.log("test1")
//   render(<App />)
//   let btn = screen.getByRole("button")
//   fireEvent.click(btn)
//   expect(screen.getByText("expected output")).toBeInTheDocument()
// })

// test("test4", () => {
//   console.log("test2")
//   render(<App />)
//   let input = screen.getByRole("textbox") // input
//   fireEvent.change(input, { target: { value: "abc" } })
//   expect(input.value).toBe("abc test")
// })

test("renders MyComponent correctly", () => {
  const { asFragment } = render(<App />);
  expect(asFragment()).toMatchSnapshot();
});
