import gleam/int
import gleam/list
import gleam/result
import gleam/set
import gleam/string

pub opaque type Op {
  Push(Int)
  Mul(Int)
  Div(Int)
  Replace(String, String)
  Oct
  Backspace
}

pub type Input =
List(Op)

pub fn parse(raw: String) -> Input {
  string.split(raw, " ")
  |> list.map(string.drop_end(_, 1))
  |> list.map(string.drop_start(_, 1))
  |> list.map(fn(op) {
    let assert Ok(code) = case op {
      "*" <> a -> a |> int.parse |> result.map(Mul)
      "/" <> a -> a |> int.parse |> result.map(Div)
      "oct" -> Oct |> Ok
      "bksp" -> Backspace |> Ok
      op ->
      case int.parse(op) {
        Ok(a) -> Push(a) |> Ok
        Error(_) -> {
          let assert [a, b] = string.split(op, "->")
          Replace(a, b) |> Ok
        }
      }
    }

    code
  })
}

pub fn part_one(input: Input) {
  let assert Ok(answer) =
  {
    use a <- list.flat_map(input)
    let first = set.from_list([run_program([a], 0)])

    use b <- list.flat_map(input)
    let second = set.insert(first, run_program([a, b], 0))

    use c <- list.flat_map(input)
    [set.insert(second, run_program([a, b, c], 0))]
  }
  |> list.reduce(set.union)

  set.to_list(answer)
  |> int.sum
  |> int.to_string
}

pub fn part_two(input: Input) -> String {
  input
  |> run_part_two(set.from_list([0]))
  |> set.to_list
  |> int.sum
  |> int.to_string
}

fn run_part_two(input: Input, results: set.Set(Int)) {
  let new_results =
  set.fold(results, results, fn(results, buffer) {
    list.fold(input, results, fn(results, op) {
      set.insert(results, apply_op(buffer, op))
    })
  })

  case set.size(new_results) - set.size(results) {
    0 -> new_results
    _ -> run_part_two(input, new_results)
  }
}

fn run_program(program: List(Op), buffer: Int) -> Int {
  list.fold(program, buffer, apply_op)
}

fn apply_op(buffer: Int, op: Op) -> Int {
  let res =
  case op {
    Push(a) -> buffer * 10 + a |> Ok
    Mul(a) -> buffer * a |> Ok
    Div(a) -> int.floor_divide(buffer, a)
    Backspace -> int.floor_divide(buffer, 10)
    Oct -> int.to_base8(buffer) |> int.parse
    Replace(a, b) ->
    int.to_string(buffer)
    |> string.replace(a, b)
    |> int.parse
  }
  |> result.unwrap(0)

  case res {
    n if n < 10000 -> n
    _ -> buffer
  }
}
