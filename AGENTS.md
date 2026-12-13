<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Keep all routes and fixed chrome inside the shared, centered mobile frame in RootShell; its transformed containing block prevents wide-screen headers, navigation, and demo controls from escaping the phone canvas.
- Ghost playback cursor coordinates originate in viewport space; subtract the shared mobile-frame offset when rendering so simulated taps remain aligned on wide screens.
- Auth owns the prominent walkthrough trigger beside hands-on exploration; hide the idle floating trigger on auth to avoid duplicate entry points, and keep Ghost's sign-in target aligned with the hands-on button label.
- Let the managed Vite/TanStack build package its own deployment output; do not add a postbuild copy from the legacy .output/public directory, which the current target does not create.
- The root URL always redirects to /auth, which remains accessible with saved sessions; pre-trip checks live at /shift-start so operational links do not bypass or loop through the showcase entry.
