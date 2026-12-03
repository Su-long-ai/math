# C04 checkpoint 57 — full-correspondence rainbow extends from two-edge blocks to every fixed-length hard-theta arm

**Issue:** #25  
**Branch:** \`research/c04-codegree-transfer\`  
**Status:** PROVED exact full-series color multiplicity for arbitrary fixed arm length. Scalar eighth remains OPEN at selected-unit-branch / operator visibility.

C03 checkpoint 76 proves a global theorem for a physical **two-edge** B04 walk:

\[
\text{one prescribed full exact composite correspondence}
\Longrightarrow
M^{o(1)}
\text{ physical walks}.
\]

Its proof uses C01's projective branch-spectrum factorization.

The hard-level common-boundary theta, however, has arm length
\[
k>1/\delta,
\]
so fixed finite-return jets cannot be a terminal argument uniformly in the
excess exponent.

This checkpoint upgrades the exact correspondence theorem to **every fixed
length \(k\)** without recursively recovering the whole prefix.

The key is only the last edge.

For a length-\(k\) physical arm
\[
\mathcal P=e_1e_2\cdots e_k
\]
on the live unit chart, let
\[
\mathscr C(\mathcal P)
\]
be the complete exact B04 composed correspondence.

Then:

\[
\boxed{
\mathscr C(\mathcal P)
\Longrightarrow
O_k(1)
\text{ candidate shapes for the last edge }e_k.
}
\tag{1}
\]

At one fixed nonzero exact level, each candidate shape has only
\(M^{o(1)}\) physical realizations. Therefore

\[
\boxed{
\mathscr C(\mathcal P)
\Longrightarrow
M^{o(1)}
\text{ candidate physical last edges}.
}
\tag{2}
\]

On the hard-level common-boundary theta, distinct arms are internally
root-private, so their final physical edges are distinct. Hence

\[
\boxed{
\#\{\mathcal P\text{ in the theta}:
\mathscr C(\mathcal P)=C\}
\le M^{o(1)}.
}
\tag{3}
\]

Thus every polynomial-arm hard theta is automatically
**full-correspondence rainbow up to subpower multiplicity**, for its actual
long arm length.

This is an exact/full-series statement and is unaffected by the
fixed-finite-jet voltage-lift no-go.

---

## 1. One-edge projective spectrum

Use C01's live B04 edge shape coordinates
\[
B=\alpha-1\ne0,
\qquad
L,
\]
and the branch multiplier equation at source infinity
\[
(\mu-1)Q(\mu)=0.
\]

The canonical unit branch has
\[
\mu=1
\]
and is simple.

The remaining projective degree-two divisor
\[
\boxed{
S(e)=\{\mu_+(e),\mu_-(e)\}\subset\mathbf P^1
}
\tag{4}
\]
is the nonunit projective spectrum of the edge.

C01's projective spectrum theorem gives

\[
\boxed{
S(e)
\Longrightarrow
\#\{(\alpha,L)\}\le3
}
\tag{5}
\]
on the complete live unit chart, including repeated, zero and infinite
nonunit multipliers.

No generic-spectrum hypothesis is needed.

---

## 2. The prefix canonical unit branch is always a local isomorphism at infinity

For every live edge \(e_i\), let
\[
F_{i,0}
\]
denote its canonical unit branch at infinity.

It has the form
\[
F_{i,0}(W)
=
W+O(W^{-2}),
\]
hence is a formal/local analytic isomorphism at infinity with multiplier one.

For the prefix
\[
\mathcal P_{<k}
=
e_1\cdots e_{k-1},
\]
compose these canonical unit branches:
\[
\boxed{
F_{<k,0}
=
F_{k-1,0}\circ\cdots\circ F_{1,0}.
}
\tag{6}
\]

Then
\[
F_{<k,0}(W)
=
W+O(W^{-2}),
\]
so its multiplier is again one and it is a local isomorphism at infinity.

This uses the exact full series, not a finite jet truncation.

---

## 3. The last-edge nonunit spectrum is visible in the full long composite

Take any projective branch \(G\) of the final edge \(e_k\) above infinity,
with leading multiplier
\[
\mu(G).
\]

Compose it after the prefix canonical unit branch:
\[
G\circ F_{<k,0}.
\]

Because \(F_{<k,0}\) has multiplier one,
\[
\boxed{
\mu(G\circ F_{<k,0})
=
\mu(G).
}
\tag{7}
\]

Moreover \(G\circ F_{<k,0}\) is an actual branch of the complete composed
correspondence
\[
\mathscr C(\mathcal P)
=
e_k\circ\cdots\circ e_1.
\]

Therefore the final edge spectrum occurs as a projective submultiset of the
full branch divisor of the long composite:

\[
\boxed{
S(e_k)
\subset
\operatorname{Spec}_\infty
\mathscr C(\mathcal P)
}
\tag{8}
\]
with multiplicity.

This is the same visibility mechanism used in C01's two-edge proof, and it
does **not** depend on the prefix having length one.

---

## 4. One full long correspondence gives only \(O_k(1)\) candidate last-edge spectra

Every single B04 edge correspondence has fixed absolute algebraic degree.
For fixed \(k\), the complete \(k\)-edge composite therefore has degree

\[
D_k=O_k(1).
\]

Hence the branch divisor of a prescribed
\[
\mathscr C(\mathcal P)
\]
above source infinity has at most
\[
D_k
\]
points counted with multiplicity.

The unknown final spectrum \(S(e_k)\) is a projective multiset of size two.
Therefore the number of possible candidate submultisets is at most

\[
\boxed{
\binom{D_k+1}{2}
=
O_k(1).
}
\tag{9}
\]

For every candidate spectrum, (5) leaves at most three last-edge shapes.

Thus

\[
\boxed{
\mathscr C(\mathcal P)
\Longrightarrow
O_k(1)
\text{ last-edge shapes}.
}
\tag{10}
\]

No cancellation of correspondences and no factorization of the prefix is
claimed or needed.

---

## 5. Exact physical last-edge fibre is subpower

The hard theta lies on one fixed signed exact-level pattern
\[
t_i\in\{\pm t_*\},
\qquad t_*\ne0.
\]

For one fixed live edge shape and one fixed nonzero exact level, C01's exact
physical edge theorem gives only

\[
M^{o(1)}
\]

physical realizations globally over endpoints.

Combining with (10),

\[
\boxed{
\#\{e_k:
e_k\text{ can be the final physical edge of an arm with }
\mathscr C(\mathcal P)=C\}
\le M^{o(1)}.
}
\tag{11}
\]

This proves (2).

---

## 6. Root-private hard theta converts tail rigidity into full-color rigidity

C01/C03's hard-level theta has arms
\[
\mathcal P_1,\ldots,\mathcal P_L
\]
with the same two graph boundary roots and with:

- internal graph roots private across distinct arms;
- companion roots private across distinct arms;
- no unintended physical-root reuse.

In particular, two distinct arms cannot have the same final physical edge:
the final edge contains the common terminal boundary root together with one
private penultimate graph root and its private companion data.

Hence the map
\[
\mathcal P
\longmapsto
e_k(\mathcal P)
\]
is injective on the theta, up to the fixed finite role convention.

Now fix one full exact correspondence color \(C\).

By (11), there are only \(M^{o(1)}\) possible final physical edges among arms
with
\[
\mathscr C(\mathcal P)=C.
\]

Since each such last edge belongs to at most one theta arm,

\[
\boxed{
\#\{\mathcal P_i:
\mathscr C(\mathcal P_i)=C\}
\le M^{o(1)}.
}
\tag{12}
\]

This proves (3).

---

## 7. Weighted collision consequence

Give theta arms arbitrary nonnegative physical weights
\[
w_i.
\]

For one full correspondence color \(C\), define
\[
\nu(C)
=
\sum_{\mathscr C(\mathcal P_i)=C}w_i.
\]

By (12) and Cauchy,
\[
\nu(C)^2
\le
M^{o(1)}
\sum_{\mathscr C(\mathcal P_i)=C}w_i^2.
\]

Summing colors gives

\[
\boxed{
\sum_C\nu(C)^2
\le
M^{o(1)}
\sum_iw_i^2.
}
\tag{13}
\]

Thus the exact full-correspondence color has diagonal/subpower weighted
collision energy on the **actual long hard theta**, not only on a two-edge
clean core.

No equal-weight assumption is used.

---

## 8. Why the finite-jet no-go does not apply

The known voltage-lift obstruction says that, for every fixed jet order
\(d\), sufficiently long bounded cycles can support many returns flat through
order \(d\).

Checkpoint 57 never truncates the return.

Its color is the complete algebraic correspondence
\[
\mathscr C(\mathcal P),
\]
and the proof reads the exact projective branch divisor of that object.

The tail spectrum is visible regardless of how many low-order Laurent
coefficients vanish.

Therefore there is no contradiction with the finite-jet no-go.

---

## 9. Exact scope

This checkpoint proves:

1. exact full-correspondence rainbow/subpower color multiplicity for every
   fixed-length hard theta;
2. weighted diagonal collision energy in that full color.

It does **not** prove that different full correspondences have different
canonical all-unity branch germs.

Distinct multivalued correspondences may still share the selected unit
branch used by the scalar/B04 return.

So the remaining full-series obstruction is now exactly the common-branch
map
\[
\boxed{
\mathscr C(\mathcal P)
\longmapsto
F^{\rm unit}_{\mathcal P}.
}
\tag{14}
\]

This is the same obstruction C03 identified on the two-edge clean core, now
shown to be the **only** full-series color loss on the long hard theta as
well.

---

## 10. Successor

Attack the common-unit-branch multiplicity on the root-private hard theta.

The highest-value falsifiable statement is:

> among root-private arms with fixed exact selector provenance, one prescribed
> canonical all-unity composite germ can arise from only \(M^{o(1)}\) distinct
> full exact correspondence colors.

A proof would upgrade (13) from full-correspondence collision to the exact
selected branch seen by the scalar return.

A counterexample would isolate the precise full-series identity family that
survives every current finite-jet and full-color refinement.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
