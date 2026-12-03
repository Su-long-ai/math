# C03 checkpoint 49 — genuine joint voltage/character pair-state fibre is generically at most 20

**Branch:** \`research/c03-normalization-audit\`  
**Issue:** #24  
**Status:** PROVED generic two-port pair-state fibre theorem + exact exceptional resultant locus. Scalar eighth remains OPEN on the exceptional common-component locus.

C04 checkpoint 38 proves that, after fixing the two center records, the pair-state graph obtained from common boundary plus the physical one-character holonomy has degree at most
\[
nM^{o(1)}.
\]
The remaining factor \(n\) comes from one free physical companion root on the second walk.

C08 checkpoints 15--21 show that the genuine signed object carries a second **physical** invariant at the same time: the level-weighted B04 voltage. It is therefore natural to ask whether the pair-state degree remains \(n\) after the **joint**
\[
(H,\nu)
\]
constraint is retained.

For fixed source ports and fixed graph-boundary roots, the answer is generically no:

\[
\boxed{
\text{fixed joint voltage + physical quotient phase}
\Longrightarrow
\le 20
\text{ residue companion pairs}
}
\]
off one explicit bounded-degree resultant hypersurface in the fixed parameters.

The theorem is coordinate-correct and uses exactly the same physical edge invariants as C08. It does not insert an auxiliary projector.

## 1. One port with fixed source chord and fixed graph boundary

Work with
\[
P_\kappa(X)=X^3+\kappa X
\]
over a good field of characteristic \(>3\).

Fix a live source chord
\[
c=(x,y),
\qquad
j=x-y\ne0,
\qquad
G=P(x)-P(y)\ne0,
\]
and fix the first endpoint \(z\) of the target chord. Write the variable target as
\[
d_v=(z,v),
\qquad
q=z-v.
\]

On the live chart require
\[
q\ne0,\qquad q\ne j,
\]
together with the usual nonzero B09 denominators/phases.

The exact level-weighted B04 voltage is
\[
\boxed{
\mathcal W_{c,z}(v)
=
\bigl(G-(P(z)-P(v))\bigr)
\frac{z-v}{j-z+v}.
}
\tag{1}
\]

Put
\[
Q(a,b)=a^2+ab+b^2+\kappa.
\]
The first B09 phase simplifies exactly to
\[
\boxed{
\lambda_{c,z}(v)
=
\frac{j\,Q(z,v)}{G}
-
\frac{z-v}{j}.
}
\tag{2}
\]
It is a polynomial of degree at most two in \(v\).

For the second phase set
\[
\rho=P(z)-P(x)\ne0.
\]
Using
\[
\rho+\bigl(G-(P(z)-P(v))\bigr)=P(v)-P(y),
\]
the switched phase simplifies to
\[
\boxed{
\mu_{c,z}(v)
=
\frac{(z-x)Q(v,y)}{\rho}
-
\frac{v-y}{z-x}.
}
\tag{3}
\]
This is also a polynomial of degree at most two in \(v\).

Thus the physical one-character phase is the rational function
\[
\boxed{
\theta_{c,z}(v)
=
\frac{\lambda_{c,z}(v)}{\mu_{c,z}(v)}.
}
\tag{4}
\]

No “up to source/target units” convention is used here: (2)--(4) are the exact live B09 phases.

## 2. Two fixed ports and the joint pair-state constraints

Fix two live source/boundary states
\[
(c_1,z_1),
\qquad
(c_2,z_2).
\]
Let their variable target companions be
\[
v,\qquad w.
\]

For one two-port orientation, prescribing the total walk voltage and the one-character phase product is equivalent, after harmless sign/inversion changes, to fixing
\[
\boxed{
\mathcal W_{2}(w)-\mathcal W_{1}(v)=H
}
\tag{5}
\]
and
\[
\boxed{
\theta_2(w)=C\,\theta_1(v),
\qquad C\ne0.
}
\tag{6}
\]

Other orientation conventions replace \(H\) by \(\pm H\), \(C\) by \(C^{\pm1}\), or interchange the two ports; the degree calculation is unchanged.

## 3. The voltage equation has total degree at most five

Write
\[
D_i(t)=j_i-z_i+t
\]
and
\[
N_i(t)
=
\bigl(G_i-(P(z_i)-P(t))\bigr)(z_i-t).
\]
Then
\[
\mathcal W_i(t)=\frac{N_i(t)}{D_i(t)},
\]
with
\[
\deg N_i\le4,
\qquad
\deg D_i=1.
\]

Clearing denominators in (5) gives
\[
\boxed{
F_{H}(v,w)
=
N_2(w)D_1(v)
-
N_1(v)D_2(w)
-
H D_1(v)D_2(w)
=0.
}
\tag{7}
\]

Therefore
\[
\boxed{
\deg F_H\le5.
}
\tag{8}
\]

More precisely, its bidegrees are contained in
\[
(1,4)\cup(4,1)\cup(1,1).
\]

## 4. The quotient-phase equation has total degree at most four

By (2)--(3), each
\[
\lambda_i,\mu_i
\]
has degree at most two in its one companion variable.

Clearing (6) gives
\[
\boxed{
G_C(v,w)
=
\lambda_2(w)\mu_1(v)
-
C\,\lambda_1(v)\mu_2(w)
=0.
}
\tag{9}
\]

Hence
\[
\boxed{
\deg G_C\le4,
}
\tag{10}
\]
with bidegree at most
\[
(2,2).
\]

## 5. Bézout gives an absolute pair-state fibre off the common-component locus

Suppose
\[
\gcd(F_H,G_C)=1
\]
over the algebraic closure.

Then Bézout gives
\[
\boxed{
\#\{(v,w):F_H(v,w)=G_C(v,w)=0\}
\le
5\cdot4
=
20
}
\tag{11}
\]
counting geometric multiplicity.

Deleting poles, zero phases, repeated roots, endpoint conflicts, nonphysical roots, wrong rows, wrong exact levels, or wrong provenance only decreases the physical fibre.

At the critical first-prime scale the usual physical lifting convention contributes only \(M^{o(1)}\). Thus
\[
\boxed{
\text{joint pair-state physical degree}
\le
M^{o(1)}
}
\tag{12}
\]
whenever the two cleared curves have no common component.

This removes the \(n\) factor in C04 checkpoint 38 on the generic parameter branch.

## 6. The common-component condition is a proper bounded-degree algebraic locus

A common component exists iff the multivariate resultant condition for
\[
F_H,\quad G_C
\]
vanishes identically in the remaining variable after one variable is eliminated.

Equivalently, finitely many bounded-degree polynomial coefficients in
\[
(x_1,y_1,z_1,x_2,y_2,z_2,H,C,\kappa)
\]
vanish simultaneously.

Hence there is a bounded-degree algebraic exceptional set
\[
\boxed{
\mathfrak E_{\rm pair}=0
}
\tag{13}
\]
containing every parameter tuple with a positive-dimensional joint pair-state fibre.

This condition is **proper**, not an identity.

For example, over \(\mathbf Q\), the exact specialization
\[
\kappa=1,
\quad
c_1=(1,0),
\quad
c_2=(3,1),
\quad
z_1=4,
\quad
z_2=5,
\quad
H=2,
\quad
C=3
\]
gives
\[
\deg F_H=5,
\qquad
\deg G_C=4,
\]
and direct exact polynomial gcd is
\[
\boxed{
\gcd_{\mathbf Q[v,w]}(F_H,G_C)=1.
}
\tag{14}
\]

Therefore at least one defining resultant coefficient for the common-component locus is a nonzero polynomial.

Two further rational specializations checked in the regression have the same coprime outcome, so the properness is not tied to one accidental cancellation.

## 7. Why the character-only \(n\)-degree is real

The voltage equation is essential.

If only the one-character condition
\[
\theta_2(w)=C\theta_1(v)
\]
is kept, this is a single bidegree-\((2,2)\) equation in two free companion roots. A one-dimensional family is therefore expected.

Finite-field stress tests show exactly that behavior. In random live samples, the largest character-only pair fibres were:

\[
\begin{array}{c|ccccc}
p&11&23&47&59&101\\
\hline
\max\#\text{ fibre}
&14&33&86&105&116.
\end{array}
\]

The fibre is genuinely of order \(p\), matching C04 checkpoint 38's \(n\)-scale degree after physical restriction.

By contrast, retaining the genuine voltage at the same time gave the following random maxima:

\[
\begin{array}{c|cccc}
p&11&23&47&59\\
\hline
\max\#(H,\nu)\text{ fibre}
&4&6&8&8.
\end{array}
\]

The experiment is not used in the proof of (11); it is a negative/positive control confirming that the second physical invariant is exactly the missing codimension.

## 8. Relation to C08's joint spectral object

C08 checkpoint 20 writes the genuine collision energy as
\[
\frac1{p(p-1)}
\sum_{\xi,\chi}
\|X_{\xi,\chi}D Y_{\xi,\chi}\|_{HS}^4.
\]

Thus both labels used above are already present **before positivity**:

- additive frequency \(\xi\) is dual to the actual walk voltage;
- \(\chi\) is the one physical B09 Mellin character.

Checkpoint 49 therefore does not repair C04 checkpoint 38 by inserting a new projector after the fact. It identifies the pair-state codegree of the actual C08 joint spectral relation.

## 9. What remains

The only obstruction to replacing C04 checkpoint 38's
\[
nM^{o(1)}
\]
pair-state degree by
\[
M^{o(1)}
\]
is now the explicit common-component locus
\[
\mathfrak E_{\rm pair}=0.
\]

This is qualitatively narrower than the previous free-root obstruction.

There are three possible terminal outcomes:

1. **empty on the live two-port chart:** classify the resultant and prove no live common component;
2. **paid resonance:** show every live common component lies in a bounded source/boundary resonance already paid by same-code/shared-root/zero-phase terms;
3. **genuine exceptional family:** construct a growing physical family on \(\mathfrak E_{\rm pair}=0\); then the \(n\)-degree is sharp on that branch and must be isolated explicitly.

## 10. Highest-value successor

Compute/classify the common-component locus of (7) and (9).

A useful first reduction is to exploit the exact pole structure of the voltage function:
\[
\mathcal W_{c,z}(v)
=
-v^3+jv^2+(zj-j^2-\kappa)v+\text{const}
+
\frac{
j\bigl(G-[P(z)-P(z-j)]\bigr)
}{
v+j-z
}.
\tag{15}
\]

Thus, away from the same-gap score resonance
\[
G=P(z)-P(z-j),
\]
the voltage has one simple finite pole and one order-three pole at infinity. Any common-component correspondence must respect this highly asymmetric pole divisor in addition to the quotient-phase equation.

This pole structure is the natural route to classifying \(\mathfrak E_{\rm pair}\).

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
