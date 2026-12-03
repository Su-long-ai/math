# C01 checkpoint 10 — fixed cross-anchor canonical lines carry a genuine cubic \(K=t/p\)

**Status: PROVED absolute fixed-line carry fibre and fan trichotomy.**  
Branch: \`research/c01-global-endpoint-sum\`  
Issue: #22

This is specific to C01's alternate-pairing fan.  It is stronger than the
generic fixed-\(t\) \(M^{o(1)}\) reverse-fibre statement, although it still
permits a sharp linear fan.

## 1. Fixed cross anchors

Consider one genuine first-prime four-root transition
\[
r=(x,y,z,w)
\]
with exact level
\[
t=P(x)-P(y)-P(z)+P(w)\ne0,\qquad p\mid t.
\tag{1}
\]
Write
\[
j=x-y,\qquad j'=z-w.
\]

In the C01 reverse-fan application, the two **cross anchors**
\[
\boxed{y,\ z}
\tag{2}
\]
are fixed, while \(x,w\) vary.

Let
\[
a\in\{1,\ldots,p-1\}
\]
be the canonical residue
\[
j\equiv a j'\pmod p
\]
and let
\[
\boxed{
U=\frac{j-a j'}p\in\mathbf Z.
}
\tag{3}
\]

Then (3) is not merely a congruence.  It gives the exact affine line
\[
x-y=a(z-w)+pU,
\]
hence
\[
\boxed{
x=c-aw,\qquad c:=y+az+pU.
}
\tag{4}
\]

Thus for fixed \((y,z,a,U)\), every physical transition lies on one exact
integer affine line in the two moving endpoints \((x,w)\).

## 2. The exact carry quotient is a cubic on that line

Substitute (4) into (1):
\[
t(w)=P(c-aw)+P(w)-P(y)-P(z).
\tag{5}
\]

For
\[
P(X)=A X^3+B X^2+C X+D,\qquad A\ne0,
\]
the coefficient of \(w^3\) in (5) is
\[
\boxed{A(1-a^3).}
\tag{6}
\]

On the retained nonzero-cofactor branch,
\[
\Omega\ne0\pmod p.
\]
Because both original chord scores are equal modulo \(p\),
\[
\frac{\Omega}{g}
=
\alpha-\alpha^{-1},
\qquad
\alpha=j(j')^{-1}\equiv a\pmod p.
\]
Hence
\[
a\not\equiv\pm1\pmod p.
\tag{7}
\]
In particular the least positive representative satisfies
\[
a\ne1,
\]
so the integer coefficient (6) is nonzero.

Therefore
\[
\boxed{
w\longmapsto t(w)
}
\]
is a genuine cubic polynomial over \(\mathbf Q\) (indeed over
\(\mathbf Z\) before division by \(p\)) on every retained canonical line.

For an actually attained transition, \(p\mid t(w)\), and
\[
K(w)=t(w)/p\in\mathbf Z.
\]

## 3. Absolute fixed-\((a,U,K)\) fibre

Fix the cross anchors \((y,z)\), the canonical first-line data \((a,U)\),
and one exact quotient \(K\).

Equation
\[
P(c-aw)+P(w)-P(y)-P(z)=pK
\tag{8}
\]
is a nonzero cubic polynomial equation in \(w\).  Hence over the algebraic
closure it has at most three solutions.

Each \(w\) determines \(x\) from (4).  Thus
\[
\boxed{
\#\{(x,w):
(y,z,a,U,K)\text{ fixed}\}
\le3.
}
\tag{9}
\]

This is an **absolute** physical fibre theorem; it does not use divisor
bounds, \(M^\varepsilon\), or a root-core cardinality estimate.

All other generic restrictions only thin this fibre.

## 4. Application to the two C01 alternate transitions

For one endpoint-disjoint covariance atom,
\[
\widehat U_0=(x,y'),\qquad
\widehat V_0=(y,x'),
\]
and
\[
\widehat U_1=(u',v),\qquad
\widehat V_1=(v',u).
\]

The first alternate transition may be oriented as
\[
r_+=(x,y,x',y')
\]
with fixed cross anchors
\[
(y,x')
\]
and level \(t\).

The second may be oriented as
\[
r_-=(u',v',u,v)
\]
with fixed cross anchors
\[
(v',u)
\]
and level \(-t\).

Therefore, after fixing the compressed inner endpoint
\[
V=((y,x'),(v',u)),
\]
each side of the C01 fan is a family of canonical affine lines carrying a
genuine cubic quotient
\[
K=t/p,\qquad -K.
\tag{10}
\]

If one canonical line \((a,U)\) is fixed on the \(+\) side and one
canonical line \((\widetilde a,\widetilde U)\) on the \(-\) side, the
remaining atom family is contained in the separated cubic correspondence
\[
\boxed{
K_{y,x';a,U}(y')
+
K_{v',u;\widetilde a,\widetilde U}(v)
=0.
}
\tag{11}
\]

Each one-variable polynomial in (11) has degree exactly three on the
retained branch.

Consequently a fixed line pair still admits \(O(n)\) physical solutions:
for each attained \(y'\) there are at most three possible \(v\).
This is consistent with the sharp-linear matching controls and shows why
the absolute fibre (9) alone cannot close the fan.

## 5. Cross-anchor phase / first-lift / carry trichotomy

Let \(\mathcal F\) be any fixed-cross-anchor transition family of size
\(L\), all at one first prime \(p\), on the retained nonzero-cofactor
branch.

Let
\[
Q=\#\{(a,U)\text{ attained in }\mathcal F\}.
\]

For any \(0<\theta<1\):

* if \(Q\ge L^\theta\), then writing \(D_a\) for the number of distinct
  \(a\)'s and \(D_U\) for the number of distinct \(U\)'s,
  \[
  D_aD_U\ge Q.
  \]
  Since the cofactor phase
  \[
  \lambda=a-a^{-1}
  \]
  has fibres of size at most two,
  \[
  \max(D_{\rm phase},D_U)\gg L^{\theta/2};
  \]
* if \(Q<L^\theta\), some fixed line \((a,U)\) contains more than
  \(L^{1-\theta}\) transitions.  By (9), one \(K\) occurs at most three
  times there, so
  \[
  \#\{K\text{ on that line}\}
  \gg L^{1-\theta}.
  \]

Taking
\[
\theta=\frac23
\]
gives
\[
\boxed{
\max\left(
D_{\rm phase},
D_U,
\max_{a,U}\#\{K:(a,U,K)\text{ attained}\}
\right)
\gg L^{1/3}.
}
\tag{12}
\]

No \(n^{o(1)}\) loss is needed in (12) apart from any prior generic
trimming.

## 6. Interpretation for the live small-row fan

C01 checkpoint 05 leaves, on
\[
GH<n^{1+o(1)},
\]
a possible reverse fan as large as
\[
L\asymp n/(GH)
\]
before weights.

Checkpoint 10 says every such large fixed-\(V\) fan has a power-sized
substructure of one of three forms:

1. **phase-rich:** many exact \(a-a^{-1}\) values;
2. **first-lift-rich:** many exact integer \(U\) values;
3. **one-line carry-rich:** one exact affine line and many distinct
   \(K=t/p\), with \(K\) a genuine cubic of the line parameter.

In a full C01 atom every \(K\) is synchronized with \(-K\) on the other
alternate transition.  Hence the third branch is not a free cubic image:
it is the separated cubic matching (11).

## 7. What this proves and what remains

**PROVED.**
- fixed cross anchors + one canonical first line + one exact carry quotient
  have absolute fibre at most \(3\);
- the C01 all-\(t\) fan has a phase/lift/cubic-carry trichotomy;
- the hardest one-line branch is exactly a synchronized two-cubic
  correspondence, not an unexplained \(M^{o(1)}\) fibre.

**STILL OPEN.**
A separated cubic correspondence can contain a linear matching on arbitrary
physical subsets.  Thus another positive pointwise fibre bound cannot
provide the missing factor.

**NEXT.**
Use the actual complex root coefficients before absolute values:

- phase-rich \(\to\) A01/B09 cofactor phase operator;
- first-lift-rich \(\to\) retain the exact integer \(U\)-frequency;
- one-line carry-rich \(\to\) retain Fourier frequency in \(K\) on the two
  synchronized cubic graphs (11), with the original \(1/(N_gN_h)\)
  conditional weights still attached.

Any proposed signed estimate must be regressed against the A08.17
fixed-line linear family, where the physical weights may align on a
matching.
