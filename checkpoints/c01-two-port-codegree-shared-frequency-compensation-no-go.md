# C01 checkpoint — two one-port cross-center codegree savings do not multiply through the shared-frequency XDY operator

**Status: PROVED exact operator-typing no-go + sharp nontrivial-frequency model. Scalar eighth remains OPEN.**

C02 proves, separately on each physical port, a genuine cross-center incidence saving:

- for one fixed relative one-port label, two distinct center/source states have only \(M^{o(1)}\) common physical realizations;
- on the broad near-uniform scale this improves the squared one-port incidence norm from \(n^{4+o(1)}\) to \(n^{3+o(1)}\), one factor \(n\);
- the second port satisfies the same theorem.

It is tempting to multiply these two savings through
\[
K_{\xi,\chi}=X_{\xi,\chi}DY_{\xi,\chi}
\]
and recover the missing
\[
n^{-2+o(1)}=p^{-1+o(1)}.
\]

This checkpoint proves that this inference is invalid without one further physical input.

The reason is exact and elementary:

> the **one shared** frequency \((\xi,\chi)\) does not impose the left and right relative-label equations separately.  
> It imposes only equality of the **complete word product**.

If two two-port states have left relative discrepancy \(\Delta_L\in G\) and right relative discrepancy \(\Delta_R\in G\), where
\[
G=\mathbf F_q^+\times\mathbf F_q^\times,
\]
then shared-frequency orthogonality imposes
\[
\boxed{
\Delta_L\Delta_R=1,
}
\tag{1}
\]
not
\[
\Delta_L=1,\qquad \Delta_R=1.
\tag{2}
\]

Thus a broad family may compensate a left discrepancy \(a\) by the right discrepancy \(a^{-1}\).

The fixed-label one-port codegree theorem controls every **individual** \(a\)-cell, but it does not control coherent synthesis over all
\[
a\mapsto a^{-1}.
\]

There is a sharp model in the actual group \(G\) where

- every fixed one-port relative label has degree exactly one;
- both one-port incidence problems are as sparse as possible;
- the complete-word same-frequency collision count loses the entire factor
  \[
  |H|=q\asymp n^2;
  \]
- this loss survives after the joint trivial frequency
  \[
  (\xi,\chi)=(0,\mathbf1)
  \]
  is deleted.

Therefore the two C02 \(n^{-1}\) one-port savings cannot be multiplied by
pure Schur/Bessel/tensor bookkeeping.

The remaining theorem must use genuine physical coupling between the two
ports to rule out, or pay, the inverse-compensation graph
\[
\boxed{
a\longleftrightarrow a^{-1}.
}
\tag{3}
\]

This is precisely the arithmetic content of the live two-center cross-label
dispersion branches; no further one-port fibre theorem is needed.

---

## 1. Shared Fourier orthogonality sees only the complete word

Let a physical two-port walk have left and right labels
\[
L\in G,\qquad R\in G.
\]

Its complete word label is
\[
W=LR.
\]

For two walks indexed by \(1,2\), the relative complete label is
\[
W_1W_2^{-1}
=
(L_1L_2^{-1})(R_1R_2^{-1}).
\]

Put
\[
\Delta_L=L_1L_2^{-1},
\qquad
\Delta_R=R_1R_2^{-1}.
\]

Averaging the **one actual** additive/multiplicative character of \(G\) gives
\[
\frac1{|G|}
\sum_{\gamma\in\widehat G}
\gamma(W_1W_2^{-1})
=
1_{\{W_1=W_2\}}.
\]

Therefore
\[
\boxed{
W_1=W_2
\iff
\Delta_L\Delta_R=1.
}
\tag{4}
\]

There is no second orthogonality relation which separately imposes
\[
\Delta_L=1.
\]

This is the exact same-frequency coupling.

---

## 2. What the one-port codegree theorem actually supplies

For each
\[
a\in G
\]
let
\[
A_a
\]
be the left-port cross-center incidence relation with relative label \(a\),
and
\[
B_a
\]
the corresponding right-port relation.

C02 proves strong row/column degree and Gram bounds for every fixed \(A_a\)
and every fixed \(B_a\).

But the complete-word collision relation is the union
\[
\boxed{
\mathcal C
=
\bigcup_{a\in G}
A_a\times B_{a^{-1}}.
}
\tag{5}
\]

Equation (5) is not
\[
A_1\times B_1.
\]

Hence applying the one-port estimates at \(a=1\) on both sides only controls
one slice of the physical collision set.

Even if every \(A_a,B_a\) is a matching, the union (5) can have a power
larger norm.

---

## 3. Sharp model in the actual physical label group

Take
\[
H
=
\mathbf F_q^+\times\{1\}
\le
G.
\]
Then
\[
|H|=q.
\]

On each port let the physical label set be exactly \(H\), with one abstract
outer state per label.

For
\[
x,y\in H,
\]
the relative label
\[
xy^{-1}
\]
determines \(y\) uniquely from \(x\).

Therefore:

\[
\boxed{
\text{for every fixed }a\in H,\ 
A_a\text{ and }B_a\text{ are perfect matchings.}
}
\tag{6}
\]

So the fixed-label row and column degrees are exactly one — stronger than
the physical \(M^{o(1)}\) theorem.

---

## 4. Complete-word collisions still have an extra factor q

Use additive notation on the \(H\cong\mathbf F_q\) coordinate.

A complete word is
\[
w=x+y,
\qquad
x,y\in\mathbf F_q.
\]

For every
\[
w\in\mathbf F_q
\]
there are exactly
\[
q
\]
ordered representations
\[
x+y=w.
\]

Thus the word multiplicity is
\[
\sigma(w)=q.
\]

Its collision energy is
\[
\boxed{
\sum_w\sigma(w)^2
=
q\cdot q^2
=
q^3.
}
\tag{7}
\]

If the two one-port equalities were imposed separately, the corresponding
diagonal count would be only
\[
\boxed{q^2.}
\tag{8}
\]

Therefore the shared complete-word relation has the exact loss
\[
\boxed{
\frac{q^3}{q^2}=q.
}
\tag{9}
\]

At the native scale
\[
q=n^{2+o(1)},
\]
this is precisely
\[
\boxed{n^{2+o(1)},}
\tag{10}
\]
the factor which the naive product of two one-port \(n^{-1}\) savings was
supposed to recover.

So the abstract obstruction is exponent-sharp.

---

## 5. The loss survives removal of the joint trivial frequency

The preceding model is not confined to
\[
(\xi,\chi)=(0,\mathbf1).
\]

The measure on \(G\) is supported on
\[
H=\mathbf F_q^+\times\{1\}.
\]

For every multiplicative character
\[
\chi\in\widehat{\mathbf F_q^\times},
\]
one has
\[
\chi(1)=1.
\]

Hence the Fourier transform of \(1_H\) satisfies
\[
\widehat{1_H}(\xi,\chi)
=
\sum_{x\in\mathbf F_q}e_q(\xi x).
\]

Therefore
\[
\widehat{1_H}(0,\chi)=q
\]
for **every** \(\chi\), including all nonprincipal characters, while
\[
\widehat{1_H}(\xi,\chi)=0
\qquad(\xi\ne0).
\]

The complete-word measure is
\[
1_H*1_H=q\,1_H,
\]
so
\[
\widehat{1_H*1_H}(0,\chi)=q^2
\]
for every multiplicative \(\chi\).

Thus after deleting only
\[
(0,\mathbf1),
\]
there remain
\[
q-2
\]
nontrivial joint frequencies
\[
(0,\chi),\qquad \chi\ne\mathbf1,
\]
carrying exactly the same coherent word mass.

So:

\[
\boxed{
\text{the inverse-compensation obstruction is not merely the trivial joint frequency.}
}
\tag{11}
\]

This is stronger than the earlier full-spectrum same-frequency no-go.

---

## 6. Why label-space tensoring does not fix it

Let
\[
T_L,\ T_R
\]
be the two one-port center-to-label incidence maps.

Before Fourier synthesis, one can form
\[
T_L\otimes T_R.
\]

The shared character does not evaluate the two label coordinates
independently. It first applies the group multiplication map
\[
m:G\times G\to G,
\qquad
m(a,b)=ab,
\]
and then Fourier transforms the product.

The fibres of \(m\) have size
\[
|G|.
\]

On the sharp model restricted to \(H\times H\), each fibre has size
\[
|H|=q.
\]

Therefore the synthesis map
\[
\ell^2(H\times H)
\longrightarrow
\ell^2(H),
\qquad
F(a,b)\mapsto\sum_{ab=w}F(a,b),
\]
has norm
\[
\sqrt q.
\]

At squared-norm level this costs exactly
\[
q.
\]

This is the operator form of (9).

So there is no norm-one contraction between the two independent label
spaces and the physical shared-frequency word space.

---

## 7. Relation to the current C02 two-center split

C02's two-center cross-label analysis already uses the correct variables.

For a pair of centers it studies the two physical discrepancies
\[
a=\Delta_L,
\qquad
c=\Delta_R.
\]

The complete word only requires
\[
ac=1.
\]

The current branches are:

1. primary cross-label \(a\) dispersed;
2. after fixing \(a\), companion label \(c\) dispersed;
3. fixed complete pair \((a,c)\), which is algebraically routed to
   curve / broad exact-score branches.

The present checkpoint shows why Branches 1–2 are not optional bookkeeping:
they are exactly the mechanism needed to defeat the sharp union (5).

A theorem controlling only Branch 3 cannot close the shared-frequency
operator, because the sharp model is supported on
\[
(a,a^{-1})
\]
with \(a\) running over \(q\) values.

---

## 8. Correct successor

Do not try to multiply the two fixed-label one-port Gram bounds directly.

The next analytic object should be the **inverse-compensation synthesis**
\[
\boxed{
\mathcal S
=
\sum_{a}
A_a\otimes B_{a^{-1}},
}
\tag{12}
\]
with the genuine reciprocal-row weights and exact center/cross-code state
retained.

A useful theorem must prove one of:

### A. physical compensation sparsity
Only \(M^{o(1)}\) values of \(a\) can simultaneously support large left and
right cross-center relations for one fixed physical center configuration;

### B. almost orthogonality in a
The family
\[
A_a\otimes B_{a^{-1}}
\]
has square-function / Cotlar-type norm much smaller than the triangle sum;

### C. broad-a inverse
If many \(a\)'s contribute coherently, the physical synchronized strip
enters the already-derived broad critical-shift / exact-lift carrier
architecture and is paid there.

Option C is exactly compatible with the existing C01/C03/C04 terminal
inverse machinery.

No further one-port local codegree theorem is required.

No global STATUS.md / HANDOFF.md edit is made.
