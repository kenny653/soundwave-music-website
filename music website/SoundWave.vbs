' SoundWave Application Launcher
' Simple launcher that opens the music website directly

Set objShell = CreateObject("WScript.Shell")
Set objFSO = CreateObject("Scripting.FileSystemObject")

' Get the directory where this script resides
strScriptDir = objFSO.GetParentFolderName(WScript.ScriptFullName)

' Construct path to HTML
strHTML = strScriptDir & "\index.html"

' If the HTML exists, open it
If objFSO.FileExists(strHTML) Then
    ' wrap path in quotes for spaces
    objShell.Run """" & strHTML & """", 1, False
Else
    MsgBox "Cannot find index.html in " & strScriptDir, vbCritical, "SoundWave Launcher"
End If
