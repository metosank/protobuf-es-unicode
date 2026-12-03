# Unicode fork of protobuf-es

This repository is an **unofficial fork** of
[bufbuild/protobuf-es](https://github.com/bufbuild/protobuf-es), based on the
upstream commit whose `@bufbuild/protobuf` package version is 2.17.0.

It publishes the runtime package
[`@metosank/protobuf-unicode`](https://www.npmjs.com/package/@metosank/protobuf-unicode),
which accepts non-ASCII (Unicode) identifiers in generated schemas.

## Change

`packages/protobuf/src/registry.ts`:

```diff
-const identifierRe = /^[A-Za-z0-9_]+$/;
+const identifierRe = /^[\p{L}\p{N}_]+$/u;
```

The source package name remains `@bufbuild/protobuf`, so the monorepo still
builds and tests normally. The publishable package is assembled in
`packaging/protobuf-unicode/` with the `@metosank` name.

## Important

- This is **not** an official Buf project and is not affiliated with or endorsed
  by Buf Technologies, Inc.
- The modification and repository setup were produced with substantial **AI
  assistance**. Review the code before using it in production.
- Non-ASCII identifiers are a **non-standard** Protobuf extension. `.proto`
  files using them are not valid for stock `protoc`, stock `buf`, the Buf
  Schema Registry, or other language generators.
- Only use this with the matching Unicode-aware `buf` toolchain.

## Publishing

The workflow `.github/workflows/publish.yaml` is designed for npm trusted
publishing. It publishes automatically for tags matching `v*-unicode.*`, or
manually when the `publish` workflow input is `true`, using the `latest` dist-tag.
The tag must match `packaging/protobuf-unicode/VERSION`, for example
`v2.17.0-unicode.3`.

```bash
# local build (does not publish)
npm ci
npm run build --workspace=@bufbuild/protobuf
node packaging/protobuf-unicode/build.mjs
```

The generated package is written to `packaging/protobuf-unicode/` and uses the
version in `packaging/protobuf-unicode/VERSION`.

## License

Apache-2.0 AND BSD-3-Clause, same as upstream. See [LICENSE](./LICENSE) and
`packaging/protobuf-unicode/THIRD_PARTY_NOTICES.md`.
