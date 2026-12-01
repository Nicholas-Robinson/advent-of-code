unit Contract;

interface

type
  TRunnable = class
    procedure Run(const Raw: string); virtual; abstract;
  end;

  generic TSolution<T> = class(TRunnable)
  protected
    function Parse(Raw: String): T; virtual; abstract;
    function PartOne(Input: T): String; virtual; abstract;
    function PartTwo(Input: T): String; virtual; abstract;
  public
    procedure Run(const Raw: string); override;
  end;

implementation

procedure TSolution.Run(const Raw: string);
var
  Input: T;
begin
  Input := Parse(Raw);
  WriteLn('Part One :: ', PartOne(Input));
  WriteLn('Part Two :: ', PartTwo(Input));
end;

end.
