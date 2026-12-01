program AoCMain;

uses
  SysUtils, StrUtils, Generics.Collections, Contract, Day1;

type
  TInputs = specialize TDictionary<string, string>;
  TSolutions = array of TRunnable;

function ReadInputFile(const FilePath: string): string;
var
  F: TextFile;
  Builder: TStringBuilder;
  Line: string;
begin
  Builder := TStringBuilder.Create;

  AssignFile(F, FilePath);
  Reset(F);
  try
    repeat
      ReadLn(F, Line);
      Builder.AppendLine(Line);
    until Eof(F);

    Result := Builder.ToString;
  finally
    CloseFile(F);
    Builder.Free;
  end;
end;

function ReadInputs(const Day: Integer): TInputs;
var
  FolderPath: string;
  SR: TSearchRec;
  Content: string;
begin
  Result := TInputs.Create;

  FolderPath := './input';
  if FindFirst(IncludeTrailingPathDelimiter(FolderPath) + '*', faAnyFile and not faDirectory, SR) = 0 then
  try
    repeat
      if StartsStr('day' + IntToStr(Day), SR.Name) then
      begin
        Content := ReadInputFile(FolderPath + '/' + SR.Name);
        Result.Add(SR.Name, Content);
      end;
    until FindNext(SR) <> 0;
  finally
    FindClose(SR);
  end;
end;

function InitialiseSolutions(): TSolutions;
begin
  SetLength(Result, 12);
  Result[0] := TDayOneSolution.Create;
end;

procedure RunSolution(const Tag: string; const Solution: TRunnable; const Raw: string);
begin
  if Solution <> nil then
  begin
    WriteLn();
    WriteLn(Tag);
    Solution.Run(Raw);
    WriteLn();
  end;
end;

var
  Day: Integer;
  Inputs: TInputs;
  Pair: specialize TPair<string, string>;
  Solutions: TSolutions;
begin
  Day := StrToInt(ParamStr(1));
  Solutions := InitialiseSolutions;
  Inputs := ReadInputs(Day);

  for Pair in Inputs do
  begin
    RunSolution(Pair.Key, Solutions[Day - 1], Pair.Value);
  end;
end.
