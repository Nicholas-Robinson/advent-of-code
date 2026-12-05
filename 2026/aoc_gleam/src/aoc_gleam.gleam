import argv
import day5
import gleam/int
import gleam/io
import gleam/list
import gleam/option
import gleam/result
import gleam/string
import simplifile

type Program(n) {
  Run(
  parse: fn(String) -> n,
  part_one: fn(n) -> String,
  part_two: option.Option(fn(n) -> String),
  )
  Input(name: String, content: n)
  Solution(name: String, result: String)
}

pub fn main() -> Nil {
  let assert Ok(day) = case argv.load().arguments {
    [day] -> int.parse(day)
    _ -> panic as "Expected an day to be passed in"
  }

  let assert Ok(Run(parse, part_one, part_two)) = case day {
    5 -> Run(day5.parse, day5.part_one, option.Some(day5.part_two)) |> Ok
    _ -> Error("Unimplemented day " <> int.to_string(day))
  }

  let assert Ok(input_files) = simplifile.read_directory("../input")

  let inputs =
  input_files
  |> list.filter_map(read_input_file(_, day, parse))
  |> list.reverse

  run_and_print_solution(inputs, part_one, day, "One")

  case part_two {
    option.Some(part_two) ->
    run_and_print_solution(inputs, part_two, day, "Two")
    option.None -> Nil
  }

  Nil
}

fn read_input_file(
file_name: String,
day: Int,
parse: fn(String) -> n,
) -> Result(Program(n), Nil) {
  case string.starts_with(file_name, "day" <> int.to_string(day)) {
    True ->
    simplifile.read("../input/" <> file_name)
    |> result.map(parse)
    |> result.map(Input(file_name, _))
    |> result.replace_error(Nil)

    False -> Error(Nil)
  }
}

fn run_and_print_solution(
inputs: List(Program(n)),
impl: fn(n) -> String,
day: Int,
part: String,
) -> Nil {
  let output =
  inputs
  |> list.map(run_solution(impl, _))
  |> list.map(format_solution)

  io.println("")
  io.println("Day " <> int.to_string(day) <> " :: Part " <> part)
  io.println("—————————————————")
  io.println(string.join(output, "\n"))
  io.println("")
}

fn run_solution(solution: fn(n) -> String, program: Program(n)) -> Program(n) {
  let assert Input(name, input) = program
  Solution(name, solution(input))
}

fn format_solution(program: Program(n)) -> String {
  let assert Solution(name, output) = program
  name <> "\t| " <> output
}
