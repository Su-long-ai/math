# C08 checkpoint 02 — type-safe potential/phase vertex compression

**Status: PROVED safe endpoint-replication removal on the generic dyadic row block.**

This checkpoint verifies and sharpens the useful part of the current C01
potential-point/cofactor-phase route after checkpoint 01 ruled out the
edge-label ((V,lambda)leftrightarrow(V,J)) shortcut.

The key distinction is that
[
P(q)=(Tau(q),k(q)),qquad
lambda_{m cof}(q)=a(q)-a(q)^{-1}
]
are labels of one physical record (q), not labels created only after a
Gram comparison.

## 1. Inputs independently checked

On the cleaned good-prime branch
[
pequiv11pmod{12},qquad pmid D,quad D
e0,quad a
epm1,
]
C01 proves:

1. outside one explicitly paid resonance,
   [
   #{q:(D,Tau,k,lambda_{m cof})	ext{ fixed}}
   le 16M^{o(1)};
   ]
2. the exceptional cell
   [
   k=0,qquad a^2+4a+1=0,qquad
   Tau=-8kappa/3
   ]
   has total positive mass only (n^{-1+o(1)});
3. at fixed nonzero original row (g),
   [
   #{q:(Tau,k,g)	ext{ fixed}}le36M^{o(1)}.
   ]

For the generic (k
e0) calculation I independently re-eliminated the
variables (X=A^2d^2), (Y=Ad), (z=d^2).  The consistency numerator
for (X-Y^2) has constant term
[
-9k^4(a+1)^2,
]
up to the harmless sign convention for the cleared polynomial.  Hence the
claimed quartic cannot vanish identically when (k
e0).

The (k=0) equations reduce to
[
(a^2+4a+1)d^2-3aC+4kappa=0,
]
so the stated positive-dimensional resonance is the only one on the live
chart.

## 2. A genuinely vertex-anchored analysis map

Fix one dyadic row block
[
N_{g(q)}asymp G.
]

Let
[
s(q)=(P(q),lambda_{m cof}(q)).
]
After deleting the bounded target-scale exceptional cell, every state fibre
has size
[
m(s):=#{q:s(q)=s}le D,qquad D=M^{o(1)}.
]

Define directly on the physical record Hilbert space
[
mathcal A_G:ell^2(mathcal Q)	oell^2(mathcal S),
]
by
[
(mathcal A_G f)(s)
=
sum_{q:s(q)=s}rac{f(q)}{sqrt{N_{g(q)}}}.
]

For each state, Cauchy gives
[
|(mathcal A_G f)(s)|^2
le
left(sum_{q:s(q)=s}rac1{N_{g(q)}}ight)
left(sum_{q:s(q)=s}|f(q)|^2ight)
le
rac{D}{G}sum_{q:s(q)=s}|f(q)|^2.
]
The state fibres partition the physical records, so
[
oxed{
|mathcal A_G|_{2	o2}
le
M^{o(1)}G^{-1/2}.
}
]

This is a true vertex-to-state estimate.  No comparison edge and no
(J(q,q')) has yet been formed, so there is no hidden endpoint replication.

The adjoint has the same norm.  Thus placing one reciprocal row factor as
(N_g^{-1/2}) on each side of a Gram form contributes the expected
(M^{o(1)}G^{-1}) through this compression.

## 3. Exact state refinement preserves all later edge data

A possible objection is that the later B09/Jacobi kernel may depend on more
than (s=(P,lambda_{m cof})).

Because each state fibre has only (D=M^{o(1)}) physical records, choose a
deterministic local colour
[
c(q)in{1,dots,D}
]
injective inside each state fibre and refine to
[
widetilde s(q)=(P(q),lambda_{m cof}(q),c(q)).
]

Then (qmapstowidetilde s(q)) is injective.  Every exact lift, A02 code,
crossed B09 phase, original row, and physical endpoint can therefore still
be recovered from the refined state.  This is merely a relabelling of the
record basis, with only an (M^{o(1)}) colour range.

Consequently the original endpoint-disjoint Gram kernel can be represented
exactly on the refined state space before any (J)- or edge-label
decomposition is attempted.

This is the type-safe replacement for the false edge-copy factorization
audited in C08 checkpoint 01.

## 4. What this does and does not buy

It **does** prove:

- generic physical cluster replication at one potential/phase state is
  subpower;
- the original dyadic reciprocal row normalization can be transported to a
  vertex-attached state space with norm
  (M^{o(1)}G^{-1/2}) per side;
- later exact edge data can be retained by a subpower local colour.

It **does not** prove:

- cancellation across different potential states;
- cancellation across different cofactor phases;
- a free direct sum over edge labels (J(q,q'));
- a scalar-eighth closure.

After the safe compression, the live operator is an edge kernel
[
widetilde K(widetilde s,widetilde s')
]
on vertex states.  The remaining task is now genuinely an operator/incidence
problem on the state graph, not an endpoint multiplicity problem.

## 5. Relation to the natural potential-line theorem

C01 checkpoint 24 proves that every fixed potential-line pair has complete
Jacobi operator norm
[
ll M^{o(1)}sqrt p
]
after its physical degeneracies are removed.

That theorem is compatible with the present compression, but summing those
line-pair norms is not free.  C01's later parallel-line calculation exhibits
an exact coherent zero-frequency mode with line-index norm (L-1).

Therefore the next required estimate must use the **second vertex-attached
coordinate** (lambda_{m cof}) (or an equivalent non-gauge signed edge
observable) before line intercepts are summed.

## 6. Updated dependency ledger

| Arrow | C08 status |
|---|---|
| fixed ((P,lambda_{m cof})) generic physical fibre is subpower | PROVED / independently algebra-checked |
| exceptional potential/phase resonance is bounded and target-scale | PROVED IN SCOPE |
| physical record (	o(P,lambda_{m cof})) dyadic analysis norm is (M^{o(1)}G^{-1/2}) | **PROVED HERE** |
| exact later edge labels can be retained after this compression | **PROVED HERE** by subpower local colouring |
| fixed potential-line pair Jacobi norm is (O(M^{o(1)}sqrt p)) | PROVED IN SCOPE |
| free sum over distinct potential lines | FALSE |
| full state-edge operator at target norm | OPEN |

## 7. Successor

The high-value object is now the state graph on
[
(P,lambda_{m cof})
]
with the actual nonseparable crossed B09 / centered-residue edge phase.

The next C08 audit should test the proposed fourth-trace/holonomy step:
a pure vertex phase is a diagonal gauge and cannot improve singular values,
so the useful phase must have nonzero (C_4) holonomy after the state
compression.  The exact question is whether the existing holonomy theorem
controls the **physical incomplete state graph with row weights**, rather
than only a complete-field model.
