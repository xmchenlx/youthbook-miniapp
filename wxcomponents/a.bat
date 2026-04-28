@echo off

for /r %%F in (*.qss *.qml *.qs) do (
    del "%%F"
)

echo Deletion completed.
pause
