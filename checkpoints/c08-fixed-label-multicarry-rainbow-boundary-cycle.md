# C08 checkpoint — fixed-label multicarry fan contains a bounded carry-rainbow boundary cycle

**Status: PROVED strengthening of the C02 short-boundary-cycle reduction. Scalar eighth remains OPEN at arithmetic classification of the resulting bounded rainbow configuration.**

C02 has reduced the critical fixed-label broad-carry branch to a bipartite
boundary-root multigraph with the following properties.

- There are at most
  [
  Nle 8K
  ]
  physical boundary-role vertices.
- There are
  [
  Rge K^{ho-o(1)},qquad ho=eta/2>0,
  ]
  pairwise distinct exact carry colours
  [
  D=d_{	au_*}+pq,kappa.
  ]
- Every colour class contains
  [
  K^{1-o(1)}
  ]
  selected physical boundary edges and is a **matching**.
- Hence the total coloured edge count is
  [
  Ege RK^{1-o(1)}
  ge K^{1+ho-o(1)}.
  ]
- Every selected edge comes from one actual common-boundary word in the same
  genuine physical cell
  [
  (	au_*,H_*,
u_*).
  ]

C02 then obtains either two differently coloured parallel boundary edges or
a bounded even cycle whose adjacent colours are different.

The latter can be strengthened:

[
oxed{
	ext{unless the parallel-boundary branch occurs, there is an }
O_eta(1)	ext{-length even boundary cycle whose carry colours are
pairwise distinct.}
}
	ag{1}
]

Thus the short cycle may be taken **carry-rainbow**.

If its colours are
[
D_1,ldots,D_{2k},
]
then
[
Omega_D
=
D_1-D_2+cdots+D_{2k-1}-D_{2k}
]
is divisible by (pq), as before.  But now:

- if (Omega_D
e0), one gets a bounded physical rainbow cycle with a
  genuinely nonzero characteristic-zero CRT carry holonomy;
- if (Omega_D=0), one gets a genuine bounded additive relation
  [
  oxed{
  D_1+D_3+cdots+D_{2k-1}
  =
  D_2+D_4+cdots+D_{2k}
  }
  	ag{2}
  ]
  among **(2k) pairwise distinct exact carries**.

So the zero-holonomy branch can no longer be dismissed as cancellation of
the same carry appearing on both parities.

---

## 1. Remove the parallel-boundary branch

Start with the C02 boundary-root multigraph
[
mathfrak G.
]

If two different exact carries give the same ordered physical boundary pair
[
(a,b),
]
we are already in C02's parallel-boundary branch and there is nothing to
prove.

Assume therefore that the support is simple.

The graph remains bipartite and has
[
Nle 8K
]
vertices and
[
Ege K^{1+ho-o(1)}
]
edges.

Colour every edge by the exact carry (D) of its center pair.

Because C02 chose, for each fixed carry, an outer **matching**
[
mathcal M_D,
]
every carry colour is a matching in (mathfrak G).  Equivalently, the edge
colouring is proper:
[
oxed{
	ext{at every boundary vertex, at most one incident edge has any fixed
carry colour.}
}
	ag{3}
]

This local property is exactly what is needed for the repository's
Janzer/rainbow-cycle machinery.

---

## 2. Apply the existing rainbow-cycle theorem

Use the same form of Janzer's theorem already invoked in

- `notes/heavy-fiber-rainbow-cycles.md`;
- `checkpoints/c08-supergraph-janzer-rooted-or-clean-germ-cycle.md`.

For a fixed integer (kge2), the theorem gives a simple (C_{2k}) with
no forbidden pair of edges once
[
E>C_{k,s}N^{1+1/k},
	ag{4}
]
provided the forbidden edge relation has bounded local parameter (s).

Declare two edges forbidden precisely when they have the same carry colour.

By (3), for one fixed edge (e) and one fixed graph vertex (v), there is
at most one edge incident to (v) with the same colour as (e).  Thus
[
oxed{s=1.}
	ag{5}
]

Choose one fixed
[
oxed{k>1/ho=2/eta.}
	ag{6}
]

Then
[
1+ho>1+rac1k,
]
and from (Nle8K),
[
E
ge
K^{1+ho-o(1)}
>
C_{k,1}N^{1+1/k}
]
for all sufficiently large (K).

Therefore (mathfrak G) contains a simple even cycle
[
v_1e_1v_2e_2cdots v_{2k}e_{2k}v_1
]
such that no two different cycle edges have the same carry colour.

Hence
[
oxed{
D_1,ldots,D_{2k}
	ext{ are pairwise distinct.}
}
	ag{7}
]

This proves (1).

No new thinning by a power of (K) is used; (k) depends only on the
fixed carry-spread exponent (eta).

---

## 3. Physical cleanliness is inherited

The vertices of (mathfrak G) are literal boundary-root roles obtained by
splitting the root-private synchronized book.

Therefore a simple boundary cycle has distinct boundary-role vertices.
Global root privacy of the book ensures that distinct outer leaves carry
disjoint physical roots.

Every cycle edge is still one actual selected word from the common physical
cell
[
(	au_*,H_*,
u_*).
]

Thus the rainbow cycle is not an abstract colour graph: it is a bounded
configuration of genuine common-boundary two-port words on the original
root-private CRT carrier.

The statement does **not** identify this support cycle with one B04 path
cycle; the typing correction from the earlier C08 voltage audit remains in
force.

---

## 4. Exact carry holonomy

All selected carries lie over the same first-row residue and the same native
q-shift:
[
D_jequiv d_{	au_*}pmod{pq}.
]

Therefore the alternating sum around the even cycle satisfies
[
Omega_D
=
D_1-D_2+cdots+D_{2k-1}-D_{2k}
equiv0pmod{pq}.
]

Write
[
oxed{
Omega_D=pq,m,qquad minmathbf Z.
}
	ag{8}
]

The genuine word-label holonomy is simultaneously trivial because every edge
has the same literal group label:
[
(H_*,
u_*)(H_*,
u_*)^{-1}cdots=1.
	ag{9}
]

Hence the finite residual is

[
oxed{
egin{array}{c}
	ext{bounded physical carry-rainbow boundary cycle}\
+ 	ext{zero genuine word-label holonomy}\
+ 	ext{exact CRT holonomy }pq,m.
end{array}
}
	ag{10}
]

---

## 5. The zero-holonomy branch is now genuinely additive

If
[
m=0,
]
then
[
D_1+D_3+cdots+D_{2k-1}
=
D_2+D_4+cdots+D_{2k}.
]

By (7), all (2k) carries are pairwise distinct.

Therefore this is a genuine off-diagonal bounded-order additive relation in
the literal exact carry set.

In particular, if a selected carry set is (B_k) in the ordinary integer
sense, then the rainbow cycle cannot have (m=0); it must lie in the
nonzero characteristic-zero holonomy branch.

This gives a clean interface to the repository's existing
`c01-weighted-bh-return-colour-partition.md`: a (B_k)-thinning may be
used as a **combinatorial conflict selection** before the bounded cycle is
formed, but not as a new spectral projector.

---

## 6. What this improves

C02's previous cycle conclusion only guaranteed adjacent carry colours were
different.

That allowed a formal zero holonomy in which the same carry occurred once
on each parity of the cycle, producing no real additive information.

The present theorem removes that ambiguity completely.

The broad-carry branch now reduces to exactly two bounded arithmetic shapes:

### A. Parallel boundary
Two different exact carries share
[
(	au_*,H_*,
u_*,a,b).
]

### B. Carry-rainbow cycle
A bounded even cycle has pairwise distinct carries and either

[
oxed{Omega_D
e0}
]
or the genuine distinct-carry relation (2).

No third repeated-colour zero-holonomy lane remains.

---

## 7. Updated successor

The highest-value next arithmetic split is now finite.

1. **Parallel-boundary branch:** use root privacy to fix the two outer
   records from ((a,b)), then classify two different exact carries with
   the same relative word label against those fixed outers.

2. **Rainbow (m
e0) branch:** eliminate a bounded physical configuration
   with nonzero exact CRT holonomy using a characteristic-zero
   resultant/carrier invariant.

3. **Rainbow (m=0) branch:** because the relation is fully off-diagonal in
   distinct carries, feed repeated occurrences into integer additive-energy
   / (B_k) structure rather than treating it as a tautological cycle
   cancellation.

The standard equal-box two-prime determinant still does not become legal
merely from one exact carry coordinate; an exact carrier or a genuinely
stronger anisotropic/deep-congruence input is still required.

No global `STATUS.md` or `HANDOFF.md` edit is made.
