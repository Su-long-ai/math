# C08 dual no-go — even maximal positive mass plus injective exact codes need not exceed the CP48 Mellin baseline

**Status: PROVED sharp native-shaped dual obstruction. Not a physical cubic counterexample.**

The A08 native regression shows that the final positive fixed-level graph does
not, by itself, force the C03 CP48 character lower on a real matching
control.

One might still hope that **superlinear** or even near-maximal positive
endpoint-disjoint mass \(S\), together with the exact C02 code local-fibre
theorem, automatically forces
\[
\mathcal E_\chi
\ge
n^\delta n^2S
\tag{1}
\]
for some fixed \(\delta>0\).

That is false at the level of the exact row/code/character Hilbert structure.

This checkpoint gives a sharp dual model satisfying all of the following:

- critical first-prime scale \(p\asymp n^2\);
- \(\sum_gN_g=n^2\);
- \(C_g(t)\le N_g\);
- maximal active-row count \(\asymp n^2\);
- positive endpoint-disjoint mass \(S\asymp n^4\);
- exact C02-style edge code with local fibre \(1\);
- cross-code condition at every center;
- one genuine multiplicative quotient label on every ordered edge;

yet
\[
\boxed{
\mathcal E_\chi
\asymp n^2S,
}
\tag{2}
\]
with no fixed-power excess.

Moreover the nonprincipal energy is one full factor \(p\) smaller than the
principal baseline.

Therefore:

> **No argument that uses only the row populations, positive fixed-level
> mass, local exact-code fibres, and abstract one-character Hilbert
> structure can prove the CP48 trigger.**

A successful scalar-to-Mellin lower must use a genuinely physical property
not present in this dual model — precisely the current four-state
difference-product / cofactor / switching-phase arithmetic.

This is a no-go for an abstract lower, not a counterexample to the cubic
scalar theorem.

---

## 1. Critical-scale row model

Let
\[
G=\mathbf F_p^\times,
\qquad
R=|G|=p-1.
\]

Think of
\[
R=n^{2+o(1)}
\]
as the critical active-row count.

For every
\[
g\in G
\]
create one fixed-level record \(q_g\) and set
\[
\boxed{
N_g=1,
\qquad
C_g(t)=1.
}
\tag{3}
\]

Then
\[
\sum_gN_g=R=p-1=n^{2+o(1)},
\tag{4}
\]
and the exact-row theorem
\[
C_g(t)\le D N_g
\]
holds with the strongest possible constant
\[
D=1.
\]

Let every ordered pair
\[
(g,h),\qquad g\ne h,
\]
be retained as an endpoint-disjoint atom.

Because \(N_g=N_h=1\), every reciprocal-row weight is exactly \(1\).

Hence the positive fixed-level mass is
\[
\boxed{
S
=
R(R-1)
=
(p-1)(p-2)
\asymp p^2
\asymp n^4.
}
\tag{5}
\]

This is the absolute critical positive scale, not a matching-size example.

---

## 2. Exact codes are completely injective

Assign to every ordered edge a distinct deterministic code
\[
\lambda(g,h).
\]

For example take the literal ordered pair
\[
\lambda(g,h)=(g,h).
\]

Then:

- for fixed center \(g\) and fixed code \(\lambda\), there is at most one
  neighbour \(h\);
- for fixed neighbour \(h\) and fixed code, there is at most one center;
- two different neighbours of one center always have different codes.

Thus the C02 local-code condition holds with
\[
\boxed{K=1}
\tag{6}
\]
and every Cartesian wedge is automatically cross-code.

So local code multiplicity is as favourable as possible.

---

## 3. Uniform quotient-coboundary character label

Assign every record a distinct multiplicative label
\[
\nu_g=g\in\mathbf F_p^\times.
\]

Give the ordered edge \(g\to h\) the physical-shaped quotient label
\[
\boxed{
\Phi(g,h)
=
\nu_h\nu_g^{-1}
=
h/g.
}
\tag{7}
\]

This is exactly the algebraic form of a multiplicative one-character
coboundary.

For a character \(\chi\), the CP48-shaped signed row form is
\[
Q_\chi
=
\sum_{g\ne h}\chi(h/g).
\tag{8}
\]

Because
\[
\chi(h/g)
=
\chi(h)\overline{\chi(g)},
\]
\[
Q_\chi
=
\left|\sum_{g\in G}\chi(g)\right|^2-R.
\tag{9}
\]

Therefore

### principal character
\[
\boxed{
Q_{\chi_0}
=
R(R-1)
=
S;
}
\tag{10}
\]

### every nonprincipal character
\[
\boxed{
Q_\chi=-R.
}
\tag{11}
\]

The nonprincipal family is not large despite the maximal positive graph.

---

## 4. Exact Mellin energy

Define
\[
\mathcal E_\chi
=
\frac1R
\sum_{\chi}|Q_\chi|^2.
\]

There is one principal character and \(R-1=p-2\) nonprincipal characters.
Using (10)--(11),
\[
\mathcal E_\chi
=
\frac1R
\left[
R^2(R-1)^2
+
(R-1)R^2
\right].
\]

Hence
\[
\boxed{
\mathcal E_\chi
=
R(R-1)R
=
R^2(R-1).
}
\tag{12}
\]

Since
\[
S=R(R-1),
\]
we get the exact identity
\[
\boxed{
\mathcal E_\chi
=
R\,S.
}
\tag{13}
\]

At the critical scale
\[
R=n^{2+o(1)},
\]
this is
\[
\boxed{
\mathcal E_\chi
=
n^{2+o(1)}S.
}
\tag{14}
\]

So the model sits exactly at the CP48 threshold and cannot exceed it by any
fixed power.

The principal contribution is
\[
\frac{S^2}{R}
=
R(R-1)^2,
\tag{15}
\]
while the total nonprincipal contribution is
\[
\boxed{
\mathcal E_{\rm np}
=
(R-1)R
=
S.
}
\tag{16}
\]

Thus after removing the principal baseline, the character energy is only the
positive mass itself — a full factor \(R\asymp p\) below the CP48 scale.

---

## 5. The same result from residue cells

For each
\[
u\in G,
\qquad
u\ne1,
\]
there are exactly \(R\) ordered edges with
\[
h/g=u.
\]

For \(u=1\), the diagonal \(g=h\) has been deleted, so the cell is empty.

Thus the residue-cell measure is
\[
m(u)
=
\begin{cases}
R,&u\ne1,\\
0,&u=1.
\end{cases}
\]

Its \(L^2\)-energy is
\[
\sum_um(u)^2
=
(R-1)R^2,
\]
which equals (12).

So the model is literally a near-uniform residue distribution:
maximal positive mass is spread evenly across the entire multiplicative
group.

---

## 6. Sharpness relative to CP48

For this model
\[
D=K=1.
\]

The CP48 trigger is
\[
\mathcal E_\chi
>
DK\,n^2S.
\]

With
\[
n^2\sim R,
\]
equation (13) gives equality at scale:
\[
\boxed{
\mathcal E_\chi
\sim n^2S.
}
\]

Therefore no fixed-power strengthening
\[
\mathcal E_\chi
\ge
n^\delta n^2S
\]
can follow from the listed abstract hypotheses, even at the maximum possible
positive mass.

This is stronger than the A08 native matching calibration: superlinear
positive reuse and injective codes still do not suffice abstractly.

---

## 7. Why this does not refute the physical cubic theorem

The model deliberately does **not** claim that the labels
\[
\Phi(g,h)=h/g
\]
come from one actual cubic root set with all exact B09/A03 formulas.

It is a dual/operator extremizer for the information that remains after
forgetting that arithmetic.

In particular it does not enforce:

- the genuine four-state difference-product relation
  \[
  W_\square=-\Delta A\,\Delta B;
  \]
- the true score-shift coordinate \(\tau=\Delta C\);
- the cubic pair-score / derivative-potential geometry;
- cofactor chirp phases;
- the MPSS difference-product restrictions on the physical score planes.

Those are precisely the extra inputs the current owner frontier says must be
used next.

Thus the model proves a scope theorem:

\[
\boxed{
\text{the missing CP48 lower is arithmetic/four-state, not an abstract
row/code consequence.}
}
\]

---

## 8. Consequence for C08 routing

The remaining verifier target is now very narrow.

A candidate scalar-to-code lower is admissible only if its proof uses at
least one property violated by this dual extremizer.

The most natural live property is the genuine four-state array
\[
\mathcal N_{\tau,c}(f)
\]
with
\[
c=-\Delta A\,\Delta B,
\]
for which main already has
\[
\sum_{\tau\ne0,c\ne0}
|\mathcal N_{\tau,c}(f)|^2
\ll
n^{-20/13+o(1)}
\]
on typical critical primes and
\[
\ll n^{-14/13+o(1)}
\]
on every good critical prime.

A future proof must explain how that native four-state geometry prevents the
uniform quotient-coboundary behaviour (7) on a scalar-excess carrier.

If it never invokes such extra arithmetic, this model is an exact dual
counterexample to the claimed lower.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
