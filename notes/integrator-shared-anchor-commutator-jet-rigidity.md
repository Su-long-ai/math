# Integrator — shared-anchor cycle commutator jet rigidity

**Status: PROVED formal finite-jet identities; the common-exact-level cycle lift remains OPEN.**

This sharpens B04's shared-anchor commutator checkpoint. It gives an exact algebraic description of what a family of cycle return germs must share if their commutators vanish to the first available jet order.

Let
\[
F(x)=\lambda_Fx+A_Fx^2+B_Fx^3+O(x^4),\qquad
G(x)=\lambda_Gx+A_Gx^2+B_Gx^3+O(x^4),
\]
with nonzero tangent multipliers, and define
\[
[F,G]=F^{-1}\circ G^{-1}\circ F\circ G.
\]

## 1. Non-unit tangent multipliers

The quadratic commutator coefficient is
\[
[x^2]([F,G]-x)
=
\boxed{
\kappa_2(F,G)
=\frac{A_G(1-\lambda_F)}{\lambda_G}
+\frac{A_F(\lambda_G-1)}{\lambda_F}.
}
\tag{1}
\]
This recovers B04's formula.

If \(\lambda_F,\lambda_G\ne1\), then
\[
\kappa_2(F,G)=0
\iff
\boxed{
\frac{A_F}{\lambda_F(1-\lambda_F)}
=\frac{A_G}{\lambda_G(1-\lambda_G)}.
}
\tag{2}
\]
Thus, for a family with no unit tangent multiplier, pairwise vanishing of the quadratic commutator jet forces the scalar
\[
I(F)=\frac{A_F}{\lambda_F(1-\lambda_F)}
\]
to be common to every return germ. This is a necessary condition for a commuting family, not a sufficient one.

If \(\lambda_F=1\) and \(\lambda_G=\mu\ne1\), then
\[
\kappa_2(F,G)=A_F(\mu-1).
\]
So vanishing forces \(A_F=0\). Under that condition, the cubic coefficient is
\[
[x^3]([F,G]-x)=B_F(\mu^2-1).
\tag{3}
\]
For \(\mu\ne\pm1\), vanishing through degree three also forces \(B_F=0\). The resonant case \(\mu=-1\) is deliberately left to a higher-jet calculation.

## 2. Unit tangent multipliers

Suppose both germs are tangent to the identity:
\[
F(x)=x+A_Fx^2+B_Fx^3+O(x^4),\qquad
G(x)=x+A_Gx^2+B_Gx^3+O(x^4).
\]
Their commutator has no quadratic or cubic term. Direct formal inversion and composition give
\[
[F,G](x)
=x+\kappa_4(F,G)x^4+O(x^5),
\]
where
\[
\boxed{
\kappa_4(F,G)
=A_G(B_F-A_F^2)-A_F(B_G-A_G^2).
}
\tag{4}
\]
Equivalently, with the two-jet vector
\[
v_F=(A_F,B_F-A_F^2),
\]
one has
\[
\kappa_4(F,G)=-\det(v_F,v_G).
\tag{5}
\]

Therefore, if every pair in a family of tangent-to-identity return germs has zero commutator coefficient through degree four, then all nonzero vectors \(v_F\) lie on one projective line. Either:
- the family has one common projective two-jet direction \([A_F:B_F-A_F^2]\); or
- every vector is zero, so every return germ is \(x+O(x^4)\) and a higher jet is needed.

This gives a finite-dimensional rigidity alternative for the \(\Lambda_{\rm cyc}=1\) branch in B04.

## 3. Relevance to the live A05 cycle family

The actual A05 cycles share the exact \((p,t,T,\eta)\) provenance and can be extracted rainbow in the cross-transition row \(\rho\) and B04's tangent-refined edge color \((\Omega/g,\ell)\). Many edge-disjoint cycles pass through a common physical root by averaging over the \(n\) possible anchors.

At such an anchor, each cycle defines a local return germ. The identities above show what must happen if a large anchored family has pairwise trivial low-order commutators:
- away from unit tangent multiplier, the scalar \(I(F)\) must be constant;
- on the unit-multiplier branch, the projective two-jet direction must be constant, unless all two-jets vanish.

The next arithmetic task is to prove that the common exact \((p,t,T)\), midpoint-lift, and physical-root constraints prevent such a large constant-jet family, or else to compute the first nonzero higher jet on that exceptional family. A modular example without common exact \(t,T\) does not meet this task.

**Scope:** (1)–(5) are exact formal power-series identities over any field of characteristic greater than five where the displayed tangent multipliers are units. They do not prove that an A05 common-exact-level cycle family has nontrivial commutators, and they do not bound the weighted fixed-lag operator or close the scalar eighth.

## 4. Regression

Run `python experiments/integrator_cycle_commutator_jet_checks.py`.

The regression checks the general quadratic coefficient, the mixed unit/non-unit cubic coefficient, the tangent-to-identity quartic coefficient, and both projective rigidity alternatives over \(\mathbf F_{1009}\).
