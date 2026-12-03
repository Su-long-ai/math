# C03 checkpoint 120 — exponent-full same-target relative fibres force a proper characteristic-zero source-degeneracy locus

**Branch:** research/c03-normalization-audit  
**Issue:** #24  
**Status:** PROVED generic all-boundary cross-center fibre bound + source-degeneracy reduction. Scalar eighth remains OPEN at classification/payment of the resulting source locus.

C03 checkpoints 117--118 reduce C04's fixed exact outer-translation branch to two fixed distinct partner center states \(f,g\) which, on at least one port, satisfy

\[
\ell_f(d)\ell_g(d)^{-1}=c
\tag{1}
\]

for \(K^{1-o(1)}\) distinct physical target records \(d\) from the same synchronized exact-\(h\) book.

The all-boundary high-energy counterexample does not by itself exclude this: it shows that one coordinate may concentrate.  Here the **full two-coordinate** relative label is fixed.

This checkpoint proves the corresponding generic theorem.

For one port, write the genuine absolute one-port map of a source chord \(c\) and target chord \(d=(z,w)\) as
\[
F_c(d)=\bigl(\mathcal W_c(d),\theta_c(d)\bigr)
\in
\mathbf G_a\times\mathbf G_m.
\]

If
\[
f=(c_1,c_2),\qquad
g=(c_3,c_4)
\]
are two center-pair states, then up to the finite orientation convention
\[
\ell_f(d)=F_{c_2}(d)F_{c_1}(d)^{-1},
\qquad
\ell_g(d)=F_{c_4}(d)F_{c_3}(d)^{-1}.
\]

Hence the same-target cross-center relative map is
\[
\boxed{
\mathcal R_{f,g}(z,w)
=
\left(
\mathcal W_{c_2}-\mathcal W_{c_1}
-\mathcal W_{c_4}+\mathcal W_{c_3},
\;
\frac{\theta_{c_2}\theta_{c_3}}
{\theta_{c_1}\theta_{c_4}}
\right).
}
\tag{2}
\]

Its Jacobian with respect to \((z,w)\) is a bounded-degree rational function whose numerator is polynomial in the target variables, the four source chords, and the fixed cubic coefficients.

That numerator is **not identically zero as a universal polynomial**.

An exact rational specialization
\[
P_\kappa(X)=X^3+\kappa X,\qquad \kappa=1,
\]
\[
c_1=(1,0),\quad
c_2=(3,1),\quad
c_3=(5,2),\quad
c_4=(8,4)
\]
gives at
\[
(z,w)=(11,6)
\]
the exact Jacobian value
\[
\boxed{
-\frac{
22647903754634124237631093
}{
184033043183586331507500
}
\ne0.
}
\tag{3}
\]

Therefore the source tuples for which
\[
d\mathcal R_{f,g}
\]
has rank \(<2\) **identically in the target chord** lie in a proper bounded-degree characteristic-zero algebraic locus
\[
\boxed{
\mathfrak S_{\rm rel}=0.
}
\tag{4}
\]

Outside \(\mathfrak S_{\rm rel}\), \(\mathcal R_{f,g}\) is generically finite.  Every fixed relative-label fibre consists of

- \(O_P(1)\) isolated target chords; plus
- only \(O_P(1)\) contracted algebraic curves of bounded degree.

Each bounded-degree target curve meets the physical chord set
\[
A\times A
\]
in only
\[
O_P(n)
\]
points.  Restoring the companion half of one exact-\(h\) outer record costs only \(M^{o(1)}\) by the uniform exact pair-score fibre theorem.

Thus, uniformly outside (4),
\[
\boxed{
f,g,c\text{ fixed}
\Longrightarrow
\#\{\text{physical exact-}h\text{ outer records }d:
\ell_f(d)\ell_g(d)^{-1}=c\}
\le
n^{1+o(1)}.
}
\tag{5}
\]

On the terminal synchronized book,
\[
K\ge n^{2-o(1)}.
\]
Therefore the
\[
K^{1-o(1)}
\]
common-target fibres produced by checkpoints 117--118 are impossible off \(\mathfrak S_{\rm rel}\).

Moreover, the matching-intersection second moment gives not merely one exceptional pair: a polynomial number of partner pairs must lie on (4).  In particular, on a fixed-\(U_*\) substar of
\[
F=K^{\delta-o(1)}
\]
partners, one can extract an anchor \(f\) with
\[
K^{\delta-O(\varepsilon)-o(1)}
\]
distinct partners \(g\) satisfying the exact characteristic-zero source-degeneracy condition.

So the fixed-outer-translation branch is now reduced to a concrete algebraic source-locus classification problem, not another target-fibre estimate.

---

## 1. Exact one-port formulas

Work after depression:
\[
P_\kappa(X)=X^3+\kappa X.
\]

For a fixed source chord
\[
c=(x,y),\qquad j=x-y\ne0,
\]
write
\[
G=P_\kappa(x)-P_\kappa(y).
\]

For a variable target chord
\[
d=(z,w),\qquad q=z-w,
\]
C03 checkpoint 54 uses the genuine level-weighted B04 voltage
\[
\boxed{
\mathcal W_c(z,w)
=
\bigl(
G-[P_\kappa(z)-P_\kappa(w)]
\bigr)
\frac{q}{j-q}.
}
\tag{6}
\]

Put
\[
Q_\kappa(a,b)=a^2+ab+b^2+\kappa.
\]

The exact B09 phases are
\[
\lambda_c(z,w)
=
\frac{jQ_\kappa(z,w)}{G}
-\frac{q}{j},
\tag{7}
\]
\[
\mu_c(z,w)
=
\frac{(z-x)Q_\kappa(w,y)}{P_\kappa(z)-P_\kappa(x)}
-\frac{w-y}{z-x},
\tag{8}
\]
and
\[
\boxed{
\theta_c(z,w)=\lambda_c(z,w)/\mu_c(z,w).
}
\tag{9}
\]

All statements below are on the usual denominator-safe nonzero-phase chart. Deleted poles and zero phases form bounded-degree exceptional divisors and do not create a power-size physical target family.

---

## 2. Cross-center same-target map

Take four fixed live source chords
\[
c_1,c_2,c_3,c_4.
\]

For the orientation in (2), define
\[
H(z,w)
=
\mathcal W_{c_2}
-\mathcal W_{c_1}
-\mathcal W_{c_4}
+\mathcal W_{c_3},
\tag{10}
\]
\[
R(z,w)
=
\frac{\theta_{c_2}\theta_{c_3}}
{\theta_{c_1}\theta_{c_4}}.
\tag{11}
\]

Other physical orientation choices only change signs/inversions and do not change the rank discussion.

Set
\[
J_{c_1,c_2,c_3,c_4}(z,w)
=
\det
\frac{\partial(H,R)}
{\partial(z,w)}.
\tag{12}
\]

After clearing the bounded list of live denominators,
\[
J=\frac{\mathcal N(z,w;\mathbf c,\kappa)}
{\mathcal D(z,w;\mathbf c,\kappa)}
\]
with \(\mathcal N\) a bounded-degree polynomial depending only on the fixed cubic degree.

The source-degenerate locus is defined by requiring every coefficient of \(\mathcal N\), viewed as a polynomial in \(z,w\), to vanish:
\[
\boxed{
\mathfrak S_{\rm rel}
=
\{\mathbf c:
\mathcal N(\,\cdot\,,\,\cdot\,;\mathbf c,\kappa)\equiv0\}.
}
\tag{13}
\]

This is a finite bounded-degree system in the source variables.

---

## 3. Properness of the source-degenerate locus

Use the exact specialization
\[
\kappa=1,
\]
\[
(c_1,c_2,c_3,c_4)
=
((1,0),(3,1),(5,2),(8,4)).
\]

At
\[
(z,w)=(11,6),
\]
all displayed denominators are nonzero and exact symbolic differentiation gives (3).

Hence
\[
\mathcal N
\not\equiv0
\]
as a universal polynomial.

Therefore
\[
\boxed{
\mathfrak S_{\rm rel}
\text{ is a proper bounded-degree characteristic-zero source locus.}
}
\tag{14}
\]

No finite-field experiment is used in this proof.

---

## 4. Generic finiteness outside the source locus

Fix sources outside \(\mathfrak S_{\rm rel}\).

Then
\[
J(z,w)\not\equiv0.
\]

So the rational map
\[
\mathcal R_{f,g}:\mathbf A^2\dashrightarrow
\mathbf A^1\times\mathbf G_m
\]
has generic rank two and is generically finite.

For one prescribed live label
\[
(H_0,R_0),
\]
clear denominators in
\[
H=H_0,\qquad R=R_0.
\]

The two equations have bounded degree.  Their common fibre has:

- a zero-dimensional part of uniformly bounded geometric degree;
- possibly a finite bounded list of common curve components.

All curve components lie in the critical divisor
\[
J=0
\]
together with the bounded denominator divisor, so their number and degrees are \(O_P(1)\).

Thus every fixed label fibre is contained in
\[
O_P(1)
\]
points plus
\[
O_P(1)
\]
bounded-degree plane curves.

---

## 5. Physical target bound

Let
\[
A
\]
be the physical root set, \(|A|=n\).

A bounded-degree plane curve has
\[
O_P(n)
\]
points in
\[
A\times A:
\]
for each first coordinate \(z\in A\), every nonvertical component contributes only \(O_P(1)\) second coordinates; there are only \(O_P(1)\) vertical components.

Therefore
\[
\boxed{
\#\{(z,w)\in A^2:
\mathcal R_{f,g}(z,w)=(H_0,R_0)\}
\le
O_P(n).
}
\tag{15}
\]

Now restore the full outer exact-\(h\) record.

Fixing the target chord \((z,w)\) fixes one exact pair score.  The companion pair score is determined by the fixed nonzero exact level \(h\).  C01's one-sign-tail cleanup plus the binary cubic two-sum divisor theorem gives only
\[
M^{o(1)}
\]
physical companion pairs, uniformly even at the formerly exceptional score.

Hence
\[
\boxed{
\#\{\text{outer records at fixed }h\text{ above one relative-label fibre}\}
\le
nM^{o(1)}.
}
\tag{16}
\]

This proves (5).

---

## 6. Compare with the terminal common-target fibre

Checkpoints 117--118 produce, on the fixed exact outer-translation branch,
\[
K^{1-O(\varepsilon)-o(1)}
\]
distinct physical target records with one fixed cross-center relative label.

The critical synchronized book has
\[
K\ge n^{2-\eta-o(1)}
\]
for arbitrarily small fixed terminal losses \(\eta>0\).

Choose the extraction exponents so that
\[
(2-\eta)(1-O(\varepsilon))>1.
\]

Then
\[
K^{1-O(\varepsilon)-o(1)}
\gg
n^{1+o(1)},
\]
contradicting (16).

Therefore every partner pair supporting the checkpoint-117/118 large fibre lies in
\[
\boxed{
\mathfrak S_{\rm rel}.
}
\tag{17}
\]

---

## 7. Polynomially many source pairs are forced onto the locus

Return to one fixed-\(U_*\) partner family
\[
\mathcal F,\qquad |\mathcal F|=F=K^{\delta-o(1)}.
\]

Every partner edge set
\[
E_f\subset\mathcal M_{U_*}
\]
has
\[
|E_f|\ge K^{1-\varepsilon-o(1)}.
\]

The second-moment calculation gives
\[
\sum_{f,g}|E_f\cap E_g|
\ge
F^2K^{1-2\varepsilon-o(1)}.
\tag{18}
\]

After removing the diagonal, the same scale remains when
\[
\varepsilon<\delta/3.
\]

Let a pair be **large** when
\[
|E_f\cap E_g|
\ge
\frac14K^{1-2\varepsilon-o(1)}.
\]

Since every intersection is at most \(K^{1+o(1)}\), (18) implies
\[
\boxed{
\#\{(f,g):f\ne g,\ \text{large}\}
\ge
F^2K^{-2\varepsilon-o(1)}.
}
\tag{19}
\]

Every such large pair lies in \(\mathfrak S_{\rm rel}\) by Section 6.

Therefore the directed graph on partner states defined by the exact source-degeneracy relation has average degree
\[
\boxed{
\ge
F K^{-2\varepsilon-o(1)}
=
K^{\delta-2\varepsilon-o(1)}.
}
\tag{20}
\]

In particular one source state \(f\) has a fixed-power star of distinct partners \(g\) on the proper characteristic-zero source locus.

---

## 8. Two-port Branch C1

Checkpoint 118 obtains one same partner pair \(f,g\) with large common-target fibres on **both** companion ports, with relative labels \(c\) and \(c^{-1}\).

Hence on Branch C1 the source tuple lies simultaneously in the left and right analogues
\[
\mathfrak S_{\rm rel}^{L}
\cap
\mathfrak S_{\rm rel}^{R}.
\tag{21}
\]

This intersection is an even narrower bounded-degree characteristic-zero source locus.

The present checkpoint does not claim its dimension or irreducible components; that is now the exact algebraic successor.

---

## 9. Exact successor

Do not seek another generic target fibre theorem.

The generic branch is paid by (16).

The remaining fixed-translation problem is:

> classify the proper source locus on which the cross-center relative one-port map drops rank identically, and in Branch C1 classify the simultaneous left/right intersection.

Three acceptable outcomes:

1. the rank-drop source locus is only reflection/backtrack/shared-root/source-coincidence geometry already excluded;
2. after fixing the repeated exact center translation / exact score data, every surviving component becomes a bounded-degree exact curve, paid by C02's cross-prime/Bombieri--Pila threshold;
3. construct a genuine synchronized exact-\(h\) counterfamily lying on the source-degenerate locus.

---

## 10. Verdict

**PROVED:** outside a proper bounded-degree characteristic-zero source locus, one fixed full cross-center relative label has at most \(n^{1+o(1)}\) physical exact-\(h\) target records.

**CONSEQUENCE:** the exponent-full common-target fibres from C03 checkpoints 117--118 force a polynomial source-degeneracy star.

**NEXT:** classify/pay the source rank-drop locus, especially its simultaneous two-port intersection.
