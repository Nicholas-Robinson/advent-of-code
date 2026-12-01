  unit Day1;

  interface

  uses
    Contract, Classes, SysUtils, Generics.Collections, Generics.Defaults;

  type
    TInput = array of string;

    TEntry = record
      Id: string;
      Count: Integer;
    end;

    TPairs = array of TEntry;

    TDayOneSolution = class(specialize TSolution<TInput>)
    protected
      function Parse(Raw: String): TInput; override;
      function PartOne(Input: TInput): String; override;
      function PartTwo(Input: TInput): String; override;
    end;

  implementation

  function BuildRankings(const Input: TInput): TPairs;
  var
    Dict: specialize TDictionary<string, Integer>;
    Pair: specialize TPair<string, Integer>;
    Current: Integer;
    S: string;
    I: Integer;
  begin
    Dict := specialize TDictionary<string, Integer>.Create;
    try
      for S in Input do
      begin
        if not Dict.TryGetValue(S, Current) then
          Current := 0;

        Dict.AddOrSetValue(S, Current + 1);
      end;

      SetLength(Result, Dict.Count);
      I := 0;
      for Pair in Dict do
      begin
        Result[I].Id := Pair.Key;
        Result[I].Count := Pair.Value;
        Inc(I);
      end;
    finally
      Dict.Free;
    end;
  end;

  function TDayOneSolution.Parse(Raw: String): TInput;
  var
    Parts: TStringList;
    S: string;
    i: Integer;
  begin
    Parts := TStringList.Create;
    try
      Parts.Text := Raw;
      SetLength(Result, Parts.Count);
      for i := 0 to Parts.Count - 1 do
        Result[i] := Parts[i];
    finally
      Parts.Free;
    end;
  end;

  function CompareByCountDesc(constref Left, Right: TEntry): Integer;
  begin
    if Left.Count > Right.Count then
      Result := -1
    else if Left.Count < Right.Count then
      Result := 1
    else
      Result := 0;
  end;

  function CompareByCountAsc(constref Left, Right: TEntry): Integer;
  begin
    if Left.Count < Right.Count then
      Result := -1
    else if Left.Count > Right.Count then
      Result := 1
    else
      Result := 0;
  end;

  function TDayOneSolution.PartOne(Input: TInput): String;
  type
    TSorter = specialize TComparer<TEntry>;
  var
    Ranking: TPairs;
    First, Second, Third: Integer;
  begin
    Ranking := BuildRankings(Input);
    specialize TArrayHelper<TEntry>.Sort(Ranking, TSorter.Construct(@CompareByCountDesc));

    First := StrToInt(Ranking[0].Id);
    Second := StrToInt(Ranking[1].Id);
    Third := StrToInt(Ranking[2].Id);

    Result := IntToStr(First * Second * Third);
  end;

  function TDayOneSolution.PartTwo(Input: TInput): String;
  type
    TSorter = specialize TComparer<TEntry>;
  var
    Ranking: TPairs;
    First, Second, Third: Integer;
  begin
    Ranking := BuildRankings(Input);
    specialize TArrayHelper<TEntry>.Sort(Ranking, TSorter.Construct(@CompareByCountAsc));

    First := StrToInt(Ranking[0].Id);
    Second := StrToInt(Ranking[1].Id);
    Third := StrToInt(Ranking[2].Id);

    Result := IntToStr(First * Second * Third);
  end;

  end.
