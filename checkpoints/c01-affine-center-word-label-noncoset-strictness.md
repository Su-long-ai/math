# C01 checkpoint — genuine word labels break the modular affine-line center carrier generically

**Status: PROVED algebraic-group strictness on every noncoset affine-line component; generic outer-target criterion + exact finite regressions. Scalar eighth remains OPEN on the exceptional outer-target locus / exact CRT lift.**

The preceding checkpoint constructs a genuine root-private fixed-level center family for which
\[
X(r)=(C(r),\mathcal C(r))
\]
lies on an affine line and therefore has critical
\[
(\tau,\delta)
\]
difference energy
\[
\asymp K^3.
\]

This note shows why the actual two-port word label is qualitatively stronger.

Fix one irreducible live center curve
\[
\Gamma
\]
from that affine-line carrier and one ordered outer target pair \((s,u)\).
Let
\[
\Phi_{s,u}(r)
=
\bigl(Z_{s,u}(r),Q_{s,u}(r)\bigr)
\in
\mathbb G_a\times\mathbb G_m
\]
be the genuine C02/B09 half-label.

Assume both coordinate functions
\[
Z_{s,u}|_\Gamma,
\qquad
Q_{s,u}|_\Gamma
\]
are nonconstant.

Then for every finite physical subset
\[
E\subset\Gamma
\]
of size \(K\), with bounded physical lifting multiplicity,
the relative word-label energy satisfies
\[
\boxed{
\sum_{H,\nu}
r_E(H,\nu)^2
\ll_{\deg\Gamma,\deg\Phi}
K^2,
}
\tag{1}
\]
where
\[
r_E(H,\nu)
=
\#\left\{
(r,r')\in E^2:
Z(r')-Z(r)=H,\ 
Q(r')Q(r)^{-1}=\nu
\right\}.
\]

Thus the worst modular additive carrier
\[
E_{\tau,\delta}\asymp K^3
\]
is automatically reduced by one full power by the genuine word label whenever its image curve is noncoset.

The only possible obstruction is therefore a bounded-degree **outer-target exceptional locus** on which one of the two physical word coordinates becomes constant on the center curve, or the image curve acquires a nontrivial positive-dimensional translation stabilizer.

This is exactly the kind of exceptional carrier that can be attacked next with the synchronized p-row / exact-CRT structure.

---

## 1. Algebraic-group translate lemma

Let
\[
G=\mathbb G_a\times\mathbb G_m
\]
with group law
\[
(z,q)\cdot(z',q')
=
(z+z',qq').
\]

Let
\[
\mathcal C\subset G
\]
be an irreducible algebraic curve of bounded degree.

Assume
\[
\mathcal C
\]
is not a coset of a positive-dimensional algebraic subgroup of \(G\).

Then its translation stabilizer
\[
\operatorname{Stab}(\mathcal C)
=
\{g\in G:g\mathcal C=\mathcal C\}
\]
is zero-dimensional, hence has
\[
O_{\deg\mathcal C}(1)
\]
geometric points.

For
\[
g\notin\operatorname{Stab}(\mathcal C),
\]
the two distinct curves
\[
\mathcal C,\qquad g\mathcal C
\]
have no common component. Bézout therefore gives
\[
\boxed{
|\mathcal C\cap g\mathcal C|
\le
O_{\deg\mathcal C}(1).
}
\tag{2}
\]

Now let
\[
Y\subset\mathcal C
\]
be finite, \(|Y|=K\), and define
\[
r_Y(g)
=
\#\{(x,y)\in Y^2:y x^{-1}=g\}.
\]

For nonstabilizer \(g\),
\[
r_Y(g)\ll1.
\]
For the \(O(1)\) stabilizer elements,
\[
r_Y(g)\le K.
\]

Since
\[
\sum_g r_Y(g)=K^2,
\]
\[
\begin{aligned}
\sum_g r_Y(g)^2
&\le
O(1)K^2
+
O(1)\sum_{g\notin\operatorname{Stab}}r_Y(g)\\
&\ll
\boxed{K^2}.
\end{aligned}
\tag{3}
\]

This proves the group-theoretic energy bound.

---

## 2. Why nonconstant Z and Q exclude a subgroup coset

The connected one-dimensional algebraic subgroups of
\[
\mathbb G_a\times\mathbb G_m
\]
are the two coordinate factors
\[
\mathbb G_a\times\{1\},
\qquad
\{0\}\times\mathbb G_m.
\]

Indeed there is no nonconstant algebraic group homomorphism
\[
\mathbb G_a\to\mathbb G_m
\]
or
\[
\mathbb G_m\to\mathbb G_a.
\]

Therefore every positive-dimensional subgroup coset has either

- constant multiplicative coordinate \(Q\), or
- constant additive coordinate \(Z\).

Hence if both
\[
Z|_\Gamma,\qquad Q|_\Gamma
\]
are nonconstant, the image curve
\[
\overline{\Phi_{s,u}(\Gamma)}
\]
is not a subgroup coset.

Applying (3) and the bounded algebraic degree of
\[
\Gamma\to\Phi(\Gamma)
\]
gives (1).

---

## 3. The affine-line center carrier is an irreducible conic before the exceptional coefficient

For the explicit carrier
\[
D=0,\qquad h=1,\qquad\Sigma=3,
\]
write
\[
X_2=2-X,
\qquad
Y_2=1-Y.
\]

The equal-level equation becomes
\[
\boxed{
\kappa
+6X^2-12X
-3Y^2+3Y
+7
=0.
}
\tag{4}
\]

After translating
\[
U=X-1,\qquad V=Y-\frac12,
\]
this is
\[
6U^2-3V^2+\kappa+\frac74=0.
\tag{5}
\]

So the curve is a smooth irreducible conic whenever
\[
\kappa\ne-\frac74.
\]

At the exceptional coefficient one uses the already-established
\[
\Sigma=4
\]
carrier; its degeneracy coefficient is different
\[
\kappa=-\frac{49}{16},
\]
so the two fixed carrier charts cover every rational \(\kappa\) at the support level.

Thus the word-label problem on the critical modular carrier really is a bounded-degree irreducible-curve problem.

---

## 4. Generic outer-target locus

For fixed \(\kappa\) and one chosen irreducible carrier component, the conditions

\[
Z_{s,u}|_\Gamma\text{ is constant},
\]
\[
Q_{s,u}|_\Gamma\text{ is constant}
\]
are algebraic conditions on the outer target coordinates.

Indeed, constancy is equivalent to the tangent derivative numerator vanishing identically modulo the conic equation after clearing the fixed physical denominators.

Therefore the bad target set is Zariski closed.

The finite regressions below provide a concrete physical specialization with both coordinates varying, so the corresponding universal bad condition is not tautological.

Consequently, outside a proper bounded-degree outer-target exceptional locus, the word-label image is noncoset and (1) applies.

This checkpoint does **not** yet claim that for every fixed rational \(\kappa\) the exceptional target locus has no component containing a whole synchronized CRT outer book. That is the exact remaining arithmetic question.

---

## 5. Exact finite-field regression on the worst affine line

Take
\[
\kappa=1,
\]
outer target chords
\[
d_1=(11,7),
\qquad
d_2=(13,9),
\]
and the affine-line carrier
\[
D=0,\ h=1,\ \Sigma=3.
\]

For every admissible \(\Tau\), choose one live orientation of the four center roots and greedily extract a root-private family.

The genuine half-label is
\[
Z
=
-\mathcal W(c_1,d_1)
+\mathcal W(c_2,d_2),
\]
\[
Q
=
\Theta(c_2,d_2)\Theta(c_1,d_1)^{-1}.
\]

On the tested good primes the exact relative-label energy is:

\[
\begin{array}{c|c|c}
q&K&E_{H,\nu}\\
\hline
59&7&91\\
71&8&120\\
83&10&190\\
107&10&190\\
131&14&378\\
167&18&630
\end{array}
\]

In every case
\[
\boxed{
E_{H,\nu}=2K^2-K.
}
\tag{6}
\]

This is the exact Sidon difference energy:

- the identity label occurs \(K\) times;
- every nonidentity relative label occurs exactly once.

For example at \(q=59\), four selected centers and labels are
\[
\begin{array}{c|c}
(X,X_2,Y_1,Y_2)&(Z,Q)\\
\hline
(21,40,12,48)&(12,14)\\
(24,37,17,43)&(55,44)\\
(8,53,5,55)&(41,33)\\
(23,38,14,46)&(56,27).
\end{array}
\]

The regression is evidence for the generic theorem, not a substitute for the exceptional-locus audit.

---

## 6. Consequence for complete-book strictness

The previous affine-line checkpoint proves that
\[
(\tau,\delta)
\]
can be maximally additive on a genuine root-private cubic center family.

The current theorem shows:

\[
\boxed{
\text{modular affine additivity of }(C,\mathcal C)
\quad\text{does not force word-label additivity.}
}
\]

Generically the true word label destroys the critical \(K^3\) state energy and leaves only
\[
K^2.
\]

Therefore any synchronized complete book which still saturates the word-level critical line must force one of two genuinely arithmetic alternatives:

1. **outer-target exceptional concentration:** many book outer pairs lie in the bounded-degree locus where \(Z\) or \(Q\) becomes constant / subgroup-coset on the center carrier;
2. **exact CRT lifting obstruction:** the modular center carrier does not remain generic after imposing the two fixed p-rows and literal integer score provenance.

This is much narrower than a general low-doubling/carry-profile problem.

The next target is to compute the exceptional outer-target equations for the synchronized book role convention and test them against root privacy / the fixed p-row pair.

No global STATUS.md / HANDOFF.md edit is made.
