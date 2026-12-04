# Private C4 successor: double-principal generic codimension does not reduce the physical label projections

**Branch:** \`research/main-general-induced-necklace-code-budget\`  
**Date:** 2026-12-04  
**Status:** EXACT NO-GO on the genuine double-principal hollow fixture.  The two literal principal equations have codimension two, but the source-\(\mu\), target-\(\mu\), connector-correction and D-free curved-label projections all retain their full local rank on the double-principal tangent space.

This sharpens
\`successor-c4-double-principal-source-mu-dominance.md\`
and prevents a false interpretation of the new main theorem
\`c4-b09-two-principal-generic-codim2.md\`.

Generic codimension two of
\[
H_1=H_2=1
\]
inside the full twelve-root incidence variety does **not** imply that either
the source-\(\mu\) plane or the D-free three-label code loses a dimension.

The two equations can cut projective/lambda/target directions while all of
those physical label projections remain free.

## 1. Use the same live double-principal fixture

Take
\[
P(x)=x^3-x,\qquad p=41,
\]
source roots
\[
(a_0,a_1,a_2,a_3)=(-8,-6,9,1),
\]
and targets
\[
e_{02}=(15,18),\quad e_{13}=(-11,5),
\]
\[
e_{03}=(-18,-16),\quad e_{12}=(-13,-3).
\]

The four exact transition increments equal \(1230\), all twelve roots are
distinct, every nonincidence cell is a genuine full-support hole, and
\[
H_1=H_2=1\pmod{41}.
\]

Let \(F=(F_1,F_2,F_3)\) denote the three equal-increment incidence equations.

The exact regression already gives
\[
\rank dF=3,
\qquad
\rank d(F,H_1,H_2)=5.
\tag{1}
\]

So the two principal equations are genuinely independent at this
**principal** physical point.

## 2. Source and target mu both retain rank two

Define
\[
M_1=\mu(c_{02},c_{13}),
\qquad
M_2=\mu(c_{03},c_{12}),
\tag{2}
\]
and the two target-horizontal factors
\[
N_1=\mu(e_{02},e_{13}),
\qquad
N_2=\mu(e_{03},e_{12}).
\tag{3}
\]

On the double-principal tangent space,
\[
\boxed{
\rank d(M_1,M_2)=2,
\qquad
\rank d(N_1,N_2)=2.
}
\tag{4}
\]

Thus neither the source nor target \(\mu\)-pair is forced onto a curve by the
two principal equations.

This is consistent with the three-ratio normal form: the principal cuts can
be absorbed in the decomposable lambda/projective variables.

## 3. The connector corrections also retain rank two

For a horizontal pair \(c=(x,y),d=(z,w)\), the exact slope-plus-connector
normal form uses the real crossed connector denominator
\[
\mathcal C(c,d)
=
\frac1{(w-y)Q_\kappa(z,x)}.
\]

Put
\[
C_1=\mathcal C(e_{02},e_{13}),
\qquad
C_2=\mathcal C(e_{03},e_{12}).
\tag{5}
\]

The exact tangent computation gives
\[
\boxed{
\rank d(C_1,C_2)\bigm|_{F=0,H_1=H_2=1}=2.
}
\tag{6}
\]

Therefore even the two target connector-correction variables remain locally
independent on the generic double-principal branch.

A proof cannot obtain the missing power merely by saying that
\[
\mu=\text{slope}-\Delta V\times\text{connector correction}
\]
and then treating the two corrections as one-dimensional.

## 4. The D-free curved triple also remains full rank

For the first root-disjoint pairing define
\[
t_1=d(c_{13})-d(c_{02}),
\]
\[
\ell_1=L(c_{13})-L(c_{02}),
\qquad
\ell_1^+=L(e_{13})-L(e_{02}),
\tag{7}
\]
where
\[
L(x,y)=(x-y)(x+y)^2.
\]

For the other pairing define
\[
t_2=d(c_{12})-d(c_{03}),
\]
\[
\ell_2=L(c_{12})-L(c_{03}),
\qquad
\ell_2^+=L(e_{12})-L(e_{03}).
\tag{8}
\]

At the fixture,
\[
(t_1,\ell_1,\ell_1^+)=(-1014,-158,2691),
\]
\[
(t_2,\ell_2,\ell_2^+)=(426,306,-248).
\]

For both pairings,
\[
\boxed{
\rank d(t_i,\ell_i,\ell_i^+)
\bigm|_{F=0,H_1=H_2=1}
=3.
}
\tag{9}
\]

Hence the generic double-principal condition does **not** make the D-free
three-label code lie on a two-dimensional algebraic support.

This rules out the shortcut
\[
H_1=H_2=1
\Longrightarrow
\text{one modular relation among }(t,\ell,\ell^+).
\]

## 5. Even after fixing the D-free triple, the target mu pair remains two-dimensional

For the first pairing, condition additionally on
\[
(t_1,\ell_1,\ell_1^+).
\]

The regression still gives
\[
\boxed{
\rank d(N_1,N_2)
\bigm|_{F=0,H_1=H_2=1,\;t_1,\ell_1,\ell_1^+\ {\rm fixed}}
=2.
}
\tag{10}
\]

The same holds for the connector inverses:
\[
\boxed{
\rank d(C_1,C_2)
\bigm|_{F=0,H_1=H_2=1,\;t_1,\ell_1,\ell_1^+\ {\rm fixed}}
=2.
}
\tag{11}
\]

So adding the D-free triple does not by itself convert the target-horizontal
mu geometry into a finite or one-dimensional modular fibre.

## 6. Correct interpretation of generic principal codimension two

The main generic theorem
\[
\rank d(H_1,H_2)|_{\mathcal V_\kappa}=2
\]
is still important: oversized components with codimension \(<2\) lie on the
characteristic-zero Jacobian critical carrier
\[
\mathfrak J_{\rm hol}=0.
\]

What the present fixture shows is that **generic codimension two is not a
support theorem for any of the currently available three-label physical
codes**.

The generic two cuts may live entirely in hidden/projective coordinates
which are already finite covers after a physical state is fixed, while the
large exact label supports remain full-dimensional.

Thus one must distinguish:

1. geometric codimension in the twelve-root modular variety;
2. entropy/support reduction in the exact integer physical labels.

They are not interchangeable.

## 7. Current live short-C4 successor

The remaining short branch should now be split exactly as main does.

### Generic principal branch

Use the full root-space codimension-two theorem inside the actual weighted
hard-hard / Kummer carrier.  Do not replace it by a source-\(\mu\) or
D-free-label curve count.

### Critical principal branch

Work on
\[
\boxed{\mathfrak J_{\rm hol}=0.}
\]

This is the only place where the two principal equations fail to cut the
expected two root-space dimensions.

The most compatible existing tool is the fixed-score transition curve cut:

> after all prefix/source data and the exact nonzero transition score are
> exposed, eliminate the finite four-root fibre to obtain a bounded-degree
> polynomial in the genuine raw transition coordinates \((A,B)\).  If the
> resulting norm/resultant polynomial is nonzero, the critical transition is
> contained in an \(O(nM^{o(1)})\) curve sector; if it vanishes identically,
> its coefficients define a stricter characteristic-zero carrier.

This attacks the actual Jacobian critical branch rather than trying to force
a false dimension drop in \(\mu\) or the D-free code.

## 8. Regression

The standard-library file
\[
\texttt{experiments/c4\_double\_principal\_label\_projection\_ranks.py}
\]
verifies all ranks in (4), (6), (9)--(11) exactly over \(\mathbf F_{41}\).
