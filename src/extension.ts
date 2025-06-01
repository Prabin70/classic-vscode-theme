import * as vscode from 'vscode';

export function activate(context: vscode.ExtensionContext) {
  console.log('Classic Theme extension is now active!');

  const disposable = vscode.commands.registerCommand('classic.helloWorld', () => {
    vscode.window.showInformationMessage('Hello from Classic Theme!');
  });

  context.subscriptions.push(disposable);
}

export function deactivate() {}
