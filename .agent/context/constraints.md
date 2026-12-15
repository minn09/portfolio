# Restricciones

- Convenciones: Conventional Commits en inglés; ramas `<tipo>/<slug-en-inglés>`.
- Dependencias: gestión con bun; lockfile a cargo del worker que toca dependencias.
- Ramas: commits y merges solo por rama; `main` recibe merges de PR.
- Política de merge a main: merge commit (`gh pr merge --merge`), no squash ni rebase.
- Push: el remoto `origin` usa SSH y la auth SSH falla en este entorno; usar HTTPS con el credential helper `manager` para push/PR.
- Idioma de producto: English (UI, código, comentarios, docs).
- Gate: sin `intent-quality-gate` PASS y build verde no hay merge. Repo sin CI: verificación local obligatoria.

Verificado en: 600dd49 (2026-11-23)
