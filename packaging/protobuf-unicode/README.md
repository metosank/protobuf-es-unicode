# @metosank/protobuf-unicode

> **Unofficial fork. Not affiliated with Buf Technologies, Inc.**
>
> This package is a redistribution of `@bufbuild/protobuf` 2.17.0 with a single
> change: the identifier validation in the runtime registry accepts Unicode
> letters and numbers instead of only ASCII. It is intended for use together
> with a patched `buf` CLI.
>
> **AI-assisted work:** most of the modification and packaging in this fork was
> produced with AI assistance. Review the code before using it in production.
>
> **Non-standard Protobuf:** `.proto` files that use non-ASCII identifiers are
> not valid for stock `protoc`, stock `buf`, Buf Schema Registry, or other
> language generators. Only use this in a closed JS/TS toolchain.

## What changed

`assertValidNames()` in `dist/cjs/registry.js` and `dist/esm/registry.js`:

```diff
-const identifierRe = /^[A-Za-z0-9_]+$/;
+const identifierRe = /^[\p{L}\p{N}_]+$/u;
```

Everything else is the upstream 2.17.0 source, rebuilt from this fork.

## Install

Because generated code imports `@bufbuild/protobuf`, install this package under
that alias and force the dependency graph to use it:

```json
{
  "dependencies": {
    "@bufbuild/protobuf": "npm:@metosank/protobuf-unicode@2.17.0-unicode.2",
    "@bufbuild/protoc-gen-es": "2.17.0"
  },
  "overrides": {
    "@bufbuild/protobuf": "$@bufbuild/protobuf"
  }
}
```

Then generate with a patched `buf` CLI, for example
[`@metosank/buf-unicode`](https://www.npmjs.com/package/@metosank/buf-unicode).

## License

Apache-2.0 AND BSD-3-Clause. See [LICENSE](./LICENSE) and
[THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md).

Upstream: <https://github.com/bufbuild/protobuf-es>
