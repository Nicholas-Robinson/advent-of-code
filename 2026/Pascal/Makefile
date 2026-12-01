ARG := $(word 2,$(MAKECMDGOALS))

all:
	mkdir -p build
	fpc -Mobjfpc -Sh -Fusrc -FUbuild -obuild/main src/main.pas
	echo "Running...\n"
	./build/main $(ARG)

1:
	@:

clean:
	rm -rf build
