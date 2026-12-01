# A03 checkpoint 18 — rich-fan transfer must precede exact-t localization

## CLAIM

PROVED.

For every fixed exact scalar translation t and every three outer pair
vertices,

|N_t(U_0) cap N_t(U_1) cap N_t(U_2)| <= M^o(1).

Indeed a common inner V forces

T(U_0)=T(U_1)=T(U_2),

and then T(V) is one fixed exact cubic pair sum, with only M^o(1) lifts.

Therefore the n^(2-o(1)) rich fans used by A01/A04 necessarily mix many exact
t values. A literal same-(p,t) -> one rich fan transfer is impossible.

The correct signed amplification is pre-localized:

e(alpha t(U,V))
=
e(alpha T(U)) overline{e(alpha T(V))}.

For an arbitrary complex edge matrix a_{UV}, a large global signed sum S
forces the sixth shared-inner fan Gram moment

sum_V |sum_U a_{UV}|^6 >= S^6/N^5,

which expands into fan vectors

b_{U_0,U_1,U_2}(V)
=
a_{U_0V}a_{U_1V}a_{U_2V}

without discarding phases.

## IMPACT

A01's rich-fan signed large sieve must be applied before exact-t
localization. The next transfer theorem is to show that bad/non-generic
outer triples are negligible in this SIGNED sixth fan moment.

## FILES

- notes/a03-prelocalized-signed-fan-transfer.md
- this checkpoint

## NEXT

Estimate the signed fan Gram contribution of equal-score, collinear and
vertical-bad outer triples using their O(n^4)/O(n^5) support counts plus the
conditional edge operator/atom bounds.
